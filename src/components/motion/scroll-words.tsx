"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/** Reveals words one by one when the block scrolls into view. */
export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ref.current!.children, {
        opacity: 0.1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <span ref={ref}>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`}>{word} </span>
      ))}
    </span>
  );
}
