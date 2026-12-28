"use client";
import { useEffect, useState } from "react";
export default function Ketik({ teks }: { teks: string }) {
  const [t, setT] = useState(teks);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kata = teks.split(/[|,]/).map((s) => s.trim()).filter(Boolean);
    if (!kata.length) return;
    let k = 0, n = 0, arah = 1, tunggu = 0;
    const id = setInterval(() => {
      if (tunggu > 0) { tunggu--; return; }
      n += arah;
      setT(kata[k].slice(0, n));
      if (n >= kata[k].length) { arah = -1; tunggu = 18; }
      else if (n <= 0) { arah = 1; k = (k + 1) % kata.length; }
    }, 80);
    return () => clearInterval(id);
  }, [teks]);
  return (
    <p className="text-xl sm:text-3xl mt-3 min-h-[2.6em]" style={{ color: "var(--ac)" }}>
      <span className="sr-only">{teks}</span>
      <span aria-hidden="true">{t}<span className="kursor">|</span></span>
    </p>
  );
}
