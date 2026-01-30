/* eslint-disable @typescript-eslint/no-explicit-any */

import {
  PurchaseEventData,
  StandardEventData,
} from "../components/types/facebook-pixel";

export const FB_PIXEL_ID = "1450843423131282";

export const pageview = (): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "PageView");
  }
};

// Standard events
export const event = (name: string, options: StandardEventData = {}): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", name, options);
  }
};

// Custom events
export const customEvent = (
  name: string,
  options: Record<string, any> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("trackCustom", name, options);
  }
};

// Purchase event
export const trackPurchase = (
  value: number,
  currency: string = "USD",
  orderData: Partial<PurchaseEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "Purchase", {
      value,
      currency,
      ...orderData,
    });
  }
};

// Add to Cart event
export const trackAddToCart = (
  contentName: string,
  value: number,
  currency: string = "USD",
  additionalData: Partial<StandardEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "AddToCart", {
      content_name: contentName,
      value,
      currency,
      ...additionalData,
    });
  }
};

// Initiate Checkout event
export const trackInitiateCheckout = (
  value: number,
  currency: string = "USD",
  additionalData: Partial<StandardEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "InitiateCheckout", {
      value,
      currency,
      ...additionalData,
    });
  }
};

// View Content event
export const trackViewContent = (
  contentName: string,
  value: number,
  currency: string = "USD",
  additionalData: Partial<StandardEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "ViewContent", {
      content_name: contentName,
      value,
      currency,
      ...additionalData,
    });
  }
};

// Search event
export const trackSearch = (
  searchString: string,
  additionalData: Partial<StandardEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "Search", {
      search_string: searchString,
      ...additionalData,
    });
  }
};

// Lead event
export const trackLead = (
  contentName: string,
  additionalData: Partial<StandardEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "Lead", {
      content_name: contentName,
      ...additionalData,
    });
  }
};

// Complete Registration event
export const trackCompleteRegistration = (
  additionalData: Partial<StandardEventData> = {},
): void => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "CompleteRegistration", additionalData);
  }
};
