"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/tracking";

// Mobile-only bottom bar. Hidden while any lead form is on screen and until the
// visitor has scrolled past the hero.
export default function StickyCta() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;

    function measure() {
      const forms = Array.from(document.querySelectorAll<HTMLElement>("[data-lead-form]"));
      const viewport = window.innerHeight;
      const formVisible = forms.some((form) => {
        const rect = form.getBoundingClientRect();
        return rect.top < viewport * 0.92 && rect.bottom > viewport * 0.35;
      });
      setShown(window.scrollY > 320 && !formVisible);
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function goToForm() {
    track("cta_click", { cta_location: "sticky_mobile", cta_label: "Get VIP Access" });
    const forms = Array.from(document.querySelectorAll<HTMLElement>("[data-lead-form]"));
    if (forms.length === 0) return;
    const below = forms.find((form) => form.getBoundingClientRect().top > 96);
    const target = below ?? forms[forms.length - 1];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const first = target.querySelector<HTMLElement>("input:not([tabindex='-1'])");
    if (first) {
      window.setTimeout(() => first.focus({ preventScroll: true }), reduce ? 50 : 450);
    }
  }

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-18px_rgba(15,23,41,0.5)] backdrop-blur transition-transform duration-200 md:hidden ${
        shown ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!shown}
    >
      <button
        type="button"
        onClick={goToForm}
        tabIndex={shown ? 0 : -1}
        className="flex h-[52px] w-full items-center justify-center rounded-xl bg-brand text-[16px] font-semibold text-white"
      >
        Get VIP Access
      </button>
    </div>
  );
}
