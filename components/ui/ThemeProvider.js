"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { temas } from "@/lib/data/temas";

const ThemeContext = createContext({ tema: temas[7], setTemaId: () => {} });
export const useTema = () => useContext(ThemeContext);

export default function ThemeProvider({ children }) {
  const [temaId, setTemaIdState] = useState("space");
  const tema = temas.find((t) => t.id === temaId) || temas[7];

  const setTemaId = useCallback((id) => setTemaIdState(id), []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", tema.acento);
  }, [tema]);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-tema]");
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setTemaIdState(e.target.dataset.tema)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return <ThemeContext.Provider value={{ tema, setTemaId }}>{children}</ThemeContext.Provider>;
}
