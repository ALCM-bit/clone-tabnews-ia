"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

// O confete é só decorativo: carrega a biblioteca em um chunk separado,
// depois da hidratação, para não pesar no bundle inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getPrefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// No servidor não há preferência para consultar: não renderiza o confete.
function getServerPrefersReducedMotion() {
  return true;
}

function subscribeToResize(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getWindowWidth() {
  return window.innerWidth;
}

function getWindowHeight() {
  return window.innerHeight;
}

function getServerWindowSize() {
  return null;
}

export default function Confetti() {
  const [done, setDone] = useState(false);
  // Respeita quem prefere menos animação (e poupa CPU/bateria).
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getPrefersReducedMotion,
    getServerPrefersReducedMotion,
  );

  // Ao terminar a animação, desmonta o canvas (e o listener de resize).
  if (done || prefersReducedMotion) return null;

  return <ConfettiCanvas onComplete={() => setDone(true)} />;
}

function ConfettiCanvas({ onComplete }) {
  const width = useSyncExternalStore(
    subscribeToResize,
    getWindowWidth,
    getServerWindowSize,
  );
  const height = useSyncExternalStore(
    subscribeToResize,
    getWindowHeight,
    getServerWindowSize,
  );

  if (width === null || height === null) return null;

  return (
    <ReactConfetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={onComplete}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
