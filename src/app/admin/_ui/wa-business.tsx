"use client";
import { useEffect } from "react";
import { businessHref, isWaLink } from "@/lib/wa-business";

/** Every WhatsApp link in the CRM opens WhatsApp Business on Android. Links marked data-any-whatsapp are left alone. */
export function WhatsAppBusinessLinks() {
  useEffect(() => {
    const on = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.dataset.anyWhatsapp !== undefined || !isWaLink(a.href)) return;
      const to = businessHref(a.href, navigator.userAgent);
      if (to !== a.href) { e.preventDefault(); window.location.href = to; }
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
  return null;
}
