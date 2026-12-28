"use client";
import { useState } from "react";
import c from "@/data/content.json";
export default function Skills() {
  const [a, setA] = useState(0);
  return (
    <section id="keahlian"><h2>Keahlian</h2>
      <div className="flex flex-wrap gap-2 mb-3">
        {c.keahlian.map((k, i) => <button key={i} className={`btn ${a === i ? "solid" : ""}`} aria-pressed={a === i} onClick={() => setA(i)}>{k.bidang}</button>)}
      </div>
      <ul className="flex flex-wrap gap-2">{c.keahlian[a]?.daftar.split(",").map((s, i) => <li key={i} className="border rounded px-3 py-1">{s.trim()}</li>)}</ul>
    </section>
  );
}
