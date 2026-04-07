export interface ConsentState {
  analytics: boolean;
  timestamp: number;
}

const CONSENT_COOKIE = "dtul_consent";
let currentState: ConsentState | null = null;

export function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  if (currentState) return currentState;

  const match = document.cookie.match(new RegExp("(^| )" + CONSENT_COOKIE + "=([^;]+)"));
  if (match) {
    try {
      currentState = JSON.parse(decodeURIComponent(match[2]));
      return currentState;
    } catch (e) {
      return null;
    }
  }
  return null;
}

export function setConsent(analyticsAllowed: boolean) {
  if (typeof window === "undefined") return;

  const state: ConsentState = {
    analytics: analyticsAllowed,
    timestamp: Date.now(),
  };

  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; path=/; max-age=31536000; SameSite=Lax`;
  currentState = state;

  // Dispatch custom DOM event for the tracker to pick up
  const event = new CustomEvent("consent:updated", { detail: state });
  window.dispatchEvent(event);
}

export function hasConsent(): boolean {
  return getConsent()?.analytics === true;
}
