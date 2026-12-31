"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  delay: number;
};

type ParticleTextProps = {
  text: string;
  className?: string;
  color?: string;
  highlightColor?: string;
  align?: "left" | "center";
  fontSize?: string;
  interactive?: boolean;
  trigger?: "mount" | "hover";
  weightClass?: string;
};

const SPRING = 0.12;
const FRICTION = 0.78;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function sampleGlyphs(
  text: string,
  width: number,
  height: number,
  font: string,
  density: number,
  align: "left" | "center",
  dpr: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(width * dpr));
  canvas.height = Math.max(1, Math.floor(height * dpr));
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fff";
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(
    text,
    align === "left" ? 3 : width / 2,
    height / 2 + height * 0.02,
  );

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const points: { x: number; y: number }[] = [];
  const step = Math.max(1, Math.round(density * dpr));

  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      const alpha = data[(y * canvas.width + x) * 4 + 3];
      if (alpha > 140) points.push({ x: x / dpr, y: y / dpr });
    }
  }

  return points;
}

export function ParticleText({
  text,
  className = "",
  color = "#142033",
  highlightColor = "#1f6feb",
  align = "center",
  fontSize = "clamp(3.4rem, 14vw, 7.5rem)",
  interactive = true,
  trigger = "mount",
  weightClass = "font-extrabold",
}: ParticleTextProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(trigger === "mount");
  const [staticFallback, setStaticFallback] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const textEl = textRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !textEl || !canvas) return;

    if (prefersReducedMotion()) {
      setStaticFallback(true);
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setStaticFallback(true);
      return;
    }

    let particles: Particle[] = [];
    let frame = 0;
    let running = true;
    let visible = trigger === "mount";
    let width = 0;
    let height = 0;
    let dpr = 1;
    let startedAt = 0;
    let influence = 28;
    const pointer = { x: -9999, y: -9999, active: false };
    const localHover = trigger === "hover";

    const readFont = () => {
      const styles = getComputedStyle(wrap);
      const size = Number.parseFloat(styles.fontSize) || 72;
      const weight = styles.fontWeight || "800";
      const family = styles.fontFamily || "sans-serif";
      return { size, font: `${weight} ${size}px ${family}` };
    };

    const clearTextMask = () => {
      textEl.style.maskImage = "";
      textEl.style.webkitMaskImage = "";
    };

    const applyTextMask = () => {
      if (!localHover || !pointer.active) {
        clearTextMask();
        return;
      }
      const hole = `radial-gradient(circle ${influence}px at ${pointer.x}px ${pointer.y}px, transparent 0 42%, #000 78%)`;
      textEl.style.maskImage = hole;
      textEl.style.webkitMaskImage = hole;
    };

    const build = (scatterOnStart: boolean) => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const { size, font } = readFont();
      influence = Math.max(22, Math.min(34, size * 0.95));
      const points = sampleGlyphs(text, width, height, font, 1, align, dpr);
      const scatter = scatterOnStart ? Math.min(width, height) * 0.42 : 0;
      const radius = Math.max(0.55, size / 48);

      particles = points.map((point) => {
        const angle = Math.random() * Math.PI * 2;
        const distance = scatter * (0.35 + Math.random() * 0.9);
        return {
          x: point.x + Math.cos(angle) * distance,
          y: point.y + Math.sin(angle) * distance,
          tx: point.x,
          ty: point.y,
          vx: 0,
          vy: 0,
          size: radius * (0.85 + Math.random() * 0.3),
          delay: scatterOnStart ? Math.random() * 420 : 0,
        };
      });

      startedAt = performance.now();
    };

    const draw = (now: number) => {
      if (!running) return;
      if (!visible) {
        frame = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      applyTextMask();
      const elapsed = now - startedAt;
      const repelRadius = localHover ? influence : 110;
      const repelStrength = localHover ? 7.5 : 18;

      for (const particle of particles) {
        if (elapsed >= particle.delay) {
          let ax = (particle.tx - particle.x) * SPRING;
          let ay = (particle.ty - particle.y) * SPRING;

          if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < repelRadius) {
              const force = (1 - dist / repelRadius) * repelStrength;
              ax += (dx / dist) * force;
              ay += (dy / dist) * force;
            }
          }

          particle.vx = (particle.vx + ax) * FRICTION;
          particle.vy = (particle.vy + ay) * FRICTION;
          particle.x += particle.vx;
          particle.y += particle.vy;
        }

        const fromHome = Math.hypot(particle.tx - particle.x, particle.ty - particle.y);
        const fromPointer = pointer.active
          ? Math.hypot(particle.tx - pointer.x, particle.ty - pointer.y)
          : 999;
        const inField = !localHover || fromPointer < influence + 10 || fromHome > 0.6;
        if (!inField) continue;

        const moving = Math.min(1, fromHome / 16);
        ctx.beginPath();
        ctx.fillStyle = moving > 0.12 ? highlightColor : color;
        ctx.globalAlpha = 0.82 + (1 - moving) * 0.18;
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      clearTextMask();
      if (trigger === "hover") {
        visible = false;
        setActive(false);
        ctx.clearRect(0, 0, width, height);
      }
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (trigger !== "hover") return;
      const rect = wrap.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      build(false);
      visible = true;
      setActive(true);
    };

    const start = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Continue with the fallback face if font loading fails.
      }
      if (!running) return;
      if (trigger === "mount") {
        build(true);
        setActive(true);
      }
      frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(() => {
      if (!running || !visible) return;
      build(false);
    });

    observer.observe(wrap);
    wrap.addEventListener("pointerenter", onPointerEnter);
    wrap.addEventListener("pointerleave", onPointerLeave);
    if (interactive) {
      wrap.addEventListener("pointermove", onPointerMove);
    }
    void start();

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      wrap.removeEventListener("pointerenter", onPointerEnter);
      wrap.removeEventListener("pointerleave", onPointerLeave);
      wrap.removeEventListener("pointermove", onPointerMove);
      clearTextMask();
    };
  }, [align, color, highlightColor, interactive, text, trigger]);

  const showParticles = active && !staticFallback;
  const hideWholeText = showParticles && trigger === "mount";

  return (
    <span
      ref={wrapRef}
      className={`relative block tracking-tight text-inherit ${weightClass} ${className}`}
      style={{ fontSize, lineHeight: 1, color }}
    >
      <span
        ref={textRef}
        className={`block whitespace-nowrap ${
          align === "left" ? "text-left" : "text-center"
        } ${hideWholeText ? "invisible" : "text-inherit"}`}
      >
        {text}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          showParticles ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}
