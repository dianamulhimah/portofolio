"use client";
import { useEffect } from "react";
export default function Theme() {
  useEffect(() => {
    let dark = matchMedia("(prefers-color-scheme: dark)").matches;
    try { const s = localStorage.getItem("tema"); if (s) dark = s === "dark"; } catch {}
    document.documentElement.classList.toggle("dark", dark);
  }, []);
  const ganti = () => {
    const d = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("tema", d ? "dark" : "light"); } catch {}
  };
  return <div className="text-right"><button className="btn" onClick={ganti}>Ganti tema</button></div>;
}
