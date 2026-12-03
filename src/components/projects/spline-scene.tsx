"use client";

import dynamic from "next/dynamic";
import { Component, useSyncExternalStore } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

// Decorative only: skipped on small screens and for reduced motion.
const QUERY = "(min-width: 40rem) and (prefers-reduced-motion: no-preference)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** A failed 3D scene must never take the page down. */
class SceneBoundary extends Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SplineScene({ scene }: { scene: string }) {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <SceneBoundary>
        <Spline scene={scene} />
      </SceneBoundary>
    </div>
  );
}
