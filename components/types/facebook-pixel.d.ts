/* eslint-disable @typescript-eslint/no-explicit-any */
// types/facebook-pixel.d.ts

export interface FacebookPixelOptions {
  autoConfig?: boolean;
  debug?: boolean;
}

export interface PurchaseEventData {
  content_name?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  num_items?: number;
  [key: string]: any;
}

export interface StandardEventData {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  search_string?: string;
  [key: string]: any;
}

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}
