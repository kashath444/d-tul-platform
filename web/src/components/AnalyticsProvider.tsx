"use client";

import { useEffect } from "react";
import { analytics } from "@/lib/analytics/tracker";
import { hasConsent } from "@/lib/analytics/consent";

export function AnalyticsProvider() {
  useEffect(() => {
    if (hasConsent()) {
      analytics.init();
    }
  }, []);

  return null;
}
