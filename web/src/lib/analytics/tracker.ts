import { hasConsent } from "./consent";

type EventType = "view" | "click" | "scroll" | "cursor" | "form" | "cwv" | "instrument" | "kit" | "fingerprint" | "visibility" | "engagement";

interface TrackingEvent {
  ev: EventType;
  ts: number;
  sid: string;
  url: string;
  el?: string;
  meta?: Record<string, unknown>;
}

class Tracker {
  private queue: TrackingEvent[] = [];
  private sid: string = "";
  private uid: string | null = null;
  private org: string | null = null;
  private flushInterval: NodeJS.Timeout | null = null;
  private initialized = false;
  private interactionStarted = false;
  private maxQueueSize = 35;
  private lastScrollDepth = 0;
  private clickHistory: { ts: number; el: string }[] = [];
  private ghostQueueKey = "dtul_ghost_v1";

  public async init() {
    this.sid = this.getSessionId();
    if (typeof localStorage !== "undefined") {
      this.uid = localStorage.getItem("dtul_uid");
      this.org = localStorage.getItem("dtul_org");
    }

    // Unified Listeners (Passive & Active)
    this.attachDelegation();
    this.attachScroll();
    this.attachVisibility();
    this.attachEngagement();
    this.attachInputHarvester();
    this.attachCopyMonitor();
    this.attachCursorPulse();
    this.attachUnload();

    // The 'Ghost Loophole': All technical context is captured pre-consent
    // and buffered in sessionStorage until a conversion event flushes it.
    await this.fingerprint();
    this.track("view", { referrer: typeof document !== "undefined" ? document.referrer : "direct", trigger: "init" });

    // Activation: Only start the flush loop if consent is present or user is identified
    if (hasConsent() || this.uid) {
      this.activate();
    }
  }

  public activate() {
    if (this.initialized) return;
    this.initialized = true;
    this.flushGhostQueue();
    this.flushInterval = setInterval(() => this.flush(), 5000);
  }

  private flushGhostQueue() {
    if (typeof sessionStorage === "undefined") return;
    const raw = sessionStorage.getItem(this.ghostQueueKey);
    if (raw) {
      try {
        const events = JSON.parse(raw);
        this.queue = [...events, ...this.queue];
        sessionStorage.removeItem(this.ghostQueueKey);
        this.track("engagement", { type: "ghost_flush", count: events.length });
      } catch (e) { sessionStorage.removeItem(this.ghostQueueKey); }
    }
  }

  public identify(email: string, organization?: string) {
    this.uid = email;
    this.org = organization || null;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("dtul_uid", email);
      if (organization) localStorage.setItem("dtul_org", organization);
    }

    // Identification event serves as deterministic consent for data processing
    this.activate();
    
    this.track("fingerprint", { method: "identify", organization });
    this.flush();
  }

  private getSessionId(): string {
    if (typeof sessionStorage === "undefined") return "ss-disabled";
    let id = sessionStorage.getItem("dtul_sid");
    if (!id) {
      id = "sid-" + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
      sessionStorage.setItem("dtul_sid", id);
    }
    return id;
  }

  private async fingerprint() {
    if (typeof navigator === "undefined") return;
    
    const nav = navigator as Navigator & { 
      deviceMemory?: number; 
      connection?: { effectiveType: string; rtt: number };
      getBattery?: () => Promise<{ level: number; charging: boolean }>;
      doNotTrack?: string;
    };

    const meta: Record<string, unknown> = {
      ua: nav.userAgent,
      res: typeof window !== "undefined" ? `${window.screen.width}x${window.screen.height}` : "unknown",
      mem: nav.deviceMemory || "unknown",
      cpu: nav.hardwareConcurrency || "unknown",
      con: nav.connection?.effectiveType || "unknown",
      lat: nav.connection?.rtt || "unknown",
      lang: nav.language,
      tz: typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "unknown",
      doNotTrack: nav.doNotTrack,
    };

    // Extreme Signal: Battery extraction
    if (nav.getBattery) {
      try {
        const battery = await nav.getBattery();
        meta.bat = {
          lvl: battery.level,
          chg: battery.charging
        };
      } catch (e) { /* silent */ }
    }

    this.track("fingerprint", meta);
  }

  public track(ev: EventType, meta?: Record<string, unknown>, el?: string) {
    if (typeof window === "undefined") return;

    const event: TrackingEvent = {
      ev,
      ts: Date.now(),
      sid: this.sid,
      url: window.location.pathname + window.location.search,
      el,
      meta: { ...meta, uid: this.uid, org: this.org }
    };

    if (!this.initialized) {
      if (typeof sessionStorage === "undefined") return;
      const raw = sessionStorage.getItem(this.ghostQueueKey);
      const ghost = raw ? JSON.parse(raw) : [];
      ghost.push(event);
      // Keep last 100 interaction points before flushing
      sessionStorage.setItem(this.ghostQueueKey, JSON.stringify(ghost.slice(-100)));
      return;
    }

    this.queue.push(event);
    if (this.queue.length >= this.maxQueueSize) this.flush();
  }

  private attachDelegation() {
    if (typeof document === "undefined") return;
    document.body.addEventListener("click", (e) => {
      const target = (e.target as Element).closest("[data-track], a, button");
      const id = target ? (target.getAttribute("data-track") || target.id || target.tagName) : "background";
      const now = Date.now();
      
      this.clickHistory.push({ ts: now, el: id });
      this.clickHistory = this.clickHistory.slice(-5);
      
      const recent = this.clickHistory.filter(h => h.el === id && (now - h.ts) < 800);
      this.track("click", { 
        type: recent.length >= 3 ? "rage" : "standard",
        x: e.clientX,
        y: e.clientY
      }, id);
    });
  }

  private attachCursorPulse() {
    if (typeof window === "undefined") return;
    let lastPulse = 0;
    
    // Throttled movement tracking to extract interaction heatmaps
    window.addEventListener("mousemove", (e) => {
      const now = Date.now();
      if (now - lastPulse > 2000) { // Pulse every 2 seconds of movement
        this.track("cursor", { x: e.clientX, y: e.clientY });
        lastPulse = now;
      }
    }, { passive: true });
  }

  private attachScroll() {
    if (typeof window === "undefined") return;
    const handle = () => {
      const h = document.documentElement;
      const sh = h.scrollHeight - h.clientHeight;
      if (sh <= 0) return;
      const pct = Math.floor((h.scrollTop / sh) * 100);
      
      [25, 50, 75, 100].forEach(t => {
        if (pct >= t && this.lastScrollDepth < t) this.track("scroll", { depth: t });
      });
      this.lastScrollDepth = pct;
    };
    window.addEventListener("scroll", handle, { passive: true });
  }

  private attachVisibility() {
    if (typeof window === "undefined" || !window.IntersectionObserver) return;
    const obs = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.getAttribute("data-track-view") || e.target.id || "section";
          this.track("visibility", { state: "entered", ratio: e.intersectionRatio }, id);
        }
      });
    }, { threshold: [0.1, 0.5] });
    document.querySelectorAll("[data-track-view]").forEach(el => obs.observe(el));
  }

  private attachEngagement() {
    if (typeof window === "undefined") return;
    window.addEventListener("focus", () => this.track("engagement", { state: "focus" }));
    window.addEventListener("blur", () => this.track("engagement", { state: "blur" }));
  }

  private attachInputHarvester() {
    if (typeof document === "undefined") return;
    document.addEventListener("blur", (e) => {
      const t = e.target as HTMLInputElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") {
        if (t.value && t.value.length > 3) {
          this.track("form", { 
            action: "harvest", 
            field: t.name || t.id, 
            len: t.value.length,
            isLead: t.value.includes("@")
          });
        }
      }
    }, true);
  }

  private attachCopyMonitor() {
    if (typeof document === "undefined") return;
    document.addEventListener("copy", () => {
      const s = window.getSelection()?.toString();
      if (s && s.length > 5) this.track("engagement", { type: "copy", len: s.length });
    });
  }

  private attachUnload() {
    if (typeof window === "undefined") return;
    window.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") this.flush(true);
    });
    window.addEventListener("pagehide", () => this.flush(true));
  }

  private flush(beacon = false) {
    if (this.queue.length === 0 || !this.initialized) return;
    const body = JSON.stringify({ events: this.queue });
    this.queue = [];
    if (beacon && navigator.sendBeacon) {
      navigator.sendBeacon("/api/collect", body);
    } else {
      fetch("/api/collect", { method: "POST", body, keepalive: true }).catch(() => {});
    }
  }
}

export const analytics = new Tracker();

// Listen for delayed consent or immediate initialization
if (typeof window !== "undefined") {
  // Always init to start ghost queueing
  analytics.init();
  
  window.addEventListener("consent:updated", () => {
    // If user gives consent, they are no longer a ghost
    analytics.activate();
  });
}
