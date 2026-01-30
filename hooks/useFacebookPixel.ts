/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useFacebookPixel.ts
"use client";

import { useCallback } from "react";
import * as fpixel from "@/lib/fpixel";
import {
  PurchaseEventData,
  StandardEventData,
} from "@/components/types/facebook-pixel";

export const useFacebookPixel = () => {
  const trackEvent = useCallback(
    (eventName: string, data?: StandardEventData) => {
      fpixel.event(eventName, data);
    },
    [],
  );

  const trackCustomEvent = useCallback(
    (eventName: string, data?: Record<string, any>) => {
      fpixel.customEvent(eventName, data);
    },
    [],
  );

  const trackPurchase = useCallback(
    (value: number, currency?: string, data?: Partial<PurchaseEventData>) => {
      fpixel.trackPurchase(value, currency, data);
    },
    [],
  );

  const trackAddToCart = useCallback(
    (
      contentName: string,
      value: number,
      currency?: string,
      data?: Partial<StandardEventData>,
    ) => {
      fpixel.trackAddToCart(contentName, value, currency, data);
    },
    [],
  );

  const trackInitiateCheckout = useCallback(
    (value: number, currency?: string, data?: Partial<StandardEventData>) => {
      fpixel.trackInitiateCheckout(value, currency, data);
    },
    [],
  );

  return {
    trackEvent,
    trackCustomEvent,
    trackPurchase,
    trackAddToCart,
    trackInitiateCheckout,
  };
};
