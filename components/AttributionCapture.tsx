"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/crm";

/** Saves UTM tags and ad click IDs from the landing URL (see lib/crm.ts). */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
