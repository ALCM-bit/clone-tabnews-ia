"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// O confete é só decorativo: carrega a biblioteca em um chunk separado,
// depois da hidratação, para não pesar no bundle inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Respeita quem prefere menos animação (e poupa CPU/bateria).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
    }
  }, []);

  useEffect(() => {
    // Quando a animação termina, o cleanup abaixo remove o listener.
    if (done) return;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [done]);

  // Ao terminar a animação, desmonta o canvas.
  if (done || !size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
