"use client";

import { useEffect, useState } from "react";

const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

export default function EasterEggs() {
  const [arcade, setArcade] = useState(false);

  useEffect(() => {
    let pos = 0;
    function onKey(e) {
      pos = e.key === KONAMI[pos] ? pos + 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        setArcade(true);
        setTimeout(() => setArcade(false), 3500);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!arcade) return null;
  return <div className="arcade-toast" role="status">Modo arcade ativado! Cupom fictício da prévia: ORBITA10</div>;
}
