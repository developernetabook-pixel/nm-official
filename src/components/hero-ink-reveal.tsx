"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import {
  clearInkReveal,
  useInkReveal,
} from "@/components/ink-reveal-context";

type Blot = {
  x: number;
  y: number;
  radius: number;
  target: number;
};

const COVER = "#ffffff";
const MAX_BLOTS = 90;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroInkReveal({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const { setInkReveal } = useInkReveal();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!section || !canvas || !maskCanvas) return;

    const cover = coverRef.current;

    if (prefersReducedMotion()) {
      canvas.style.display = "none";
      if (cover) cover.style.display = "none";
      setInkReveal({ maskUrl: null, section, fullInvert: true });
      return () => setInkReveal(clearInkReveal());
    }

    const ctx = canvas.getContext("2d");
    const maskCtx = maskCanvas.getContext("2d");
    if (!ctx || !maskCtx) {
      canvas.style.display = "none";
      if (cover) cover.style.display = "none";
      setInkReveal({ maskUrl: null, section, fullInvert: true });
      return () => setInkReveal(clearInkReveal());
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = true;
    let maskDirty = true;
    const blots: Blot[] = [];
    const last = { x: 0, y: 0, active: false };

    const publishMask = () => {
      setInkReveal({
        maskUrl: maskCanvas.toDataURL("image/png"),
        section,
        fullInvert: false,
      });
    };

    const fillCover = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = COVER;
      ctx.fillRect(0, 0, width, height);

      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.clearRect(0, 0, width, height);
      maskDirty = true;
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      maskCanvas.width = Math.floor(width * dpr);
      maskCanvas.height = Math.floor(height * dpr);

      blots.length = 0;
      last.active = false;
      fillCover();
      if (cover) cover.style.display = "none";
    };

    const stamp = (
      target: CanvasRenderingContext2D,
      x: number,
      y: number,
      radius: number,
      color: string,
    ) => {
      const gradient = target.createRadialGradient(
        x,
        y,
        radius * 0.18,
        x,
        y,
        radius,
      );
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.62, color.replace("1)", "0.82)"));
      gradient.addColorStop(1, color.replace("1)", "0)"));
      target.fillStyle = gradient;
      target.beginPath();
      target.arc(x, y, radius, 0, Math.PI * 2);
      target.fill();
    };

    const addBlot = (x: number, y: number) => {
      blots.push({
        x,
        y,
        radius: 10,
        target: 78 + Math.random() * 36,
      });
      if (blots.length > MAX_BLOTS) blots.shift();
    };

    const addTrail = (x: number, y: number) => {
      if (!last.active) {
        addBlot(x, y);
        last.x = x;
        last.y = y;
        last.active = true;
        return;
      }

      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.floor(dist / 16));
      for (let i = 1; i <= steps; i += 1) {
        addBlot(last.x + (dx * i) / steps, last.y + (dy * i) / steps);
      }
      last.x = x;
      last.y = y;
    };

    const draw = () => {
      if (!running) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const blot of blots) {
        if (blot.radius >= blot.target) continue;
        blot.radius += (blot.target - blot.radius) * 0.14;
        ctx.globalCompositeOperation = "destination-out";
        stamp(ctx, blot.x, blot.y, blot.radius, "rgba(0,0,0,1)");
        maskCtx.globalCompositeOperation = "source-over";
        stamp(maskCtx, blot.x, blot.y, blot.radius, "rgba(255,255,255,1)");
        maskDirty = true;
      }

      if (maskDirty) {
        publishMask();
        maskDirty = false;
      }

      frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      addTrail(event.clientX - rect.left, event.clientY - rect.top);
    };

    const onPointerLeave = () => {
      last.active = false;
    };

    resize();
    frame = requestAnimationFrame(draw);

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      setInkReveal(clearInkReveal());
    };
  }, [setInkReveal]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[50dvh] overflow-hidden md:h-[50dvh]"
    >
      <div className="absolute inset-0">
        <Image
          src="/hero-india.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        ref={coverRef}
        aria-hidden="true"
        className="absolute inset-0 bg-white"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <canvas ref={maskCanvasRef} aria-hidden="true" className="hidden" />
      <div className="relative z-10 flex h-full items-center">{children}</div>
    </section>
  );
}
