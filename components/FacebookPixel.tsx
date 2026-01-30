// components/FacebookPixel.tsx
"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import * as fpixel from "@/lib/fpixel";

export default function FacebookPixel(): null {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Initialize Facebook Pixel
    if (typeof window !== "undefined" && fpixel.FB_PIXEL_ID) {
      import("react-facebook-pixel")
        .then((x) => x.default)
        .then((ReactPixel) => {
          ReactPixel.init(fpixel.FB_PIXEL_ID, undefined, {
            autoConfig: true,
            debug: false,
          });
          ReactPixel.pageView();
        })
        .catch((error) => {
          console.error("Failed to load Facebook Pixel:", error);
        });
    }
  }, []);

  useEffect(() => {
    // Track page views on route change
    if (fpixel.FB_PIXEL_ID) {
      fpixel.pageview();
    }
  }, [pathname, searchParams]);

  return null;
}
