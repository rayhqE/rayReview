"use client";

import { useEffect, useRef } from "react";

const COUNT = 160;
const CAMERA = 2.5;

type Floating3DParticlesProps = {
  color?: string;
};

export function Floating3DParticles({
  color = "#ffffff",
}: Floating3DParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Each point sits in a cube from -1 to 1, with its own bobbing phase.
    const points = Array.from({ length: COUNT }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
      phase: Math.random() * Math.PI * 2,
    }));

    let width = 0;
    let height = 0;
    let frame = 0;

    const draw = (time: number) => {
      const angle = time * 0.00008;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      context.clearRect(0, 0, width, height);
      context.fillStyle = color;

      for (const point of points) {
        const x = point.x * cos - point.z * sin;
        const z = point.x * sin + point.z * cos;
        const y = point.y + Math.sin(time * 0.0008 + point.phase) * 0.05;
        const scale = CAMERA / (CAMERA + z);

        context.globalAlpha = Math.min(1, 0.5 * scale * scale);
        context.beginPath();
        context.arc(
          width / 2 + x * scale * width * 0.45,
          height / 2 + y * scale * height * 0.45,
          1.6 * scale,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    };

    const animate = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    });
    observer.observe(canvas);

    if (!reducedMotion) frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [color]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
