"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type CountUpStatProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  delay?: number;
};

export default function CountUpStat({
  value,
  suffix = "",
  prefix = "",
  label,
  delay = 0
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame = 0;
    let animationFrame = 0;
    const totalFrames = 64;

    const animate = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setCount(Math.round(value * progress));
      if (frame < totalFrames) animationFrame = window.requestAnimationFrame(animate);
    };

    const timer = window.setTimeout(animate, delay * 1000);

    return () => {
      window.clearTimeout(timer);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [delay, inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      <div className="text-4xl font-bold leading-none text-white sm:text-5xl lg:text-[56px]">
        {prefix}
        {count}
        {suffix}
      </div>
      <p className="mx-auto mt-4 max-w-52 text-sm font-normal leading-6 text-white/70 sm:text-base">
        {label}
      </p>
    </motion.div>
  );
}
