'use client';

import { useReportWebVitals } from 'next/web-vitals';

export function WebVitals() {
  useReportWebVitals((metric) => {
    if (process.env.NEXT_PUBLIC_WEB_VITALS_DEBUG === 'true') {
      console.info('[Web Vitals]', metric);
    }

    const analyticsEndpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;

    if (!analyticsEndpoint) {
      return;
    }

    const body = JSON.stringify(metric);

    if (navigator.sendBeacon) {
      navigator.sendBeacon(analyticsEndpoint, body);
      return;
    }

    void fetch(analyticsEndpoint, {
      method: 'POST',
      body,
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  });

  return null;
}
