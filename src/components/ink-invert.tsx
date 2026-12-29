"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useInkReveal } from "@/components/ink-reveal-context";

export function InkInvert({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const { maskUrl, section, fullInvert } = useInkReveal();

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const light = lightRef.current;
    if (!wrap || !light) return;

    const apply = () => {
      if (fullInvert) {
        light.style.opacity = "1";
        light.style.maskImage = "none";
        light.style.webkitMaskImage = "none";
        return;
      }

      if (!maskUrl || !section) {
        light.style.opacity = "0";
        light.style.maskImage = "none";
        light.style.webkitMaskImage = "none";
        return;
      }

      const wrapRect = wrap.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const mask = `url(${maskUrl})`;
      const size = `${sectionRect.width}px ${sectionRect.height}px`;
      const position = `${sectionRect.left - wrapRect.left}px ${sectionRect.top - wrapRect.top}px`;

      light.style.opacity = "1";
      light.style.maskImage = mask;
      light.style.webkitMaskImage = mask;
      light.style.maskRepeat = "no-repeat";
      light.style.webkitMaskRepeat = "no-repeat";
      light.style.maskSize = size;
      light.style.webkitMaskSize = size;
      light.style.maskPosition = position;
      light.style.webkitMaskPosition = position;
    };

    apply();
    window.addEventListener("resize", apply);
    window.addEventListener("scroll", apply, true);
    return () => {
      window.removeEventListener("resize", apply);
      window.removeEventListener("scroll", apply, true);
    };
  }, [fullInvert, maskUrl, section]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div className={fullInvert ? "invisible" : undefined}>{children}</div>
      <div
        ref={lightRef}
        aria-hidden="true"
        inert
        className="pointer-events-none absolute inset-0 text-white opacity-0 [&_*]:text-white"
      >
        {children}
      </div>
    </div>
  );
}
