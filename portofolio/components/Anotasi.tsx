"use client";
import { useState, PointerEvent } from "react";
type Box = { x: number; y: number; w: number; h: number; label: string };
const LABEL = ["Kucing", "Mobil", "Pohon"];
const WARNA = ["#d9480f", "#1c7ed6", "#2b8a3e"];

export default function Anotasi() {
  const [label, setLabel] = useState(0);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [mulai, setMulai] = useState<{ x: number; y: number } | null>(null);
  const [draf, setDraf] = useState<Box | null>(null);
  const titik = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const batas = (n: number, max: number) => Math.round(Math.min(max, Math.max(0, n)));
    return { x: batas(((e.clientX - r.left) / r.width) * 300, 300), y: batas(((e.clientY - r.top) / r.height) * 150, 150) };
  };
  return (
    <section><h2>Coba anotasi data</h2>
      <p className="mute mb-3">Pilih label, lalu tarik kotak di sekitar objek.</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {LABEL.map((l, i) => <button key={l} className={`btn ${label === i ? "solid" : ""}`} aria-pressed={label === i} onClick={() => setLabel(i)}>{l}</button>)}
        <button className="btn" onClick={() => setBoxes(boxes.slice(0, -1))}>Urungkan</button>
      </div>
      <svg viewBox="0 0 300 150" className="w-full border rounded touch-none cursor-crosshair select-none"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setMulai(titik(e)); }}
        onPointerMove={(e) => { if (!mulai) return; const t = titik(e); setDraf({ x: Math.min(t.x, mulai.x), y: Math.min(t.y, mulai.y), w: Math.abs(t.x - mulai.x), h: Math.abs(t.y - mulai.y), label: LABEL[label] }); }}
        onPointerUp={() => { if (draf && draf.w > 5 && draf.h > 5) setBoxes([...boxes, draf]); setDraf(null); setMulai(null); }}
        onPointerCancel={() => { setDraf(null); setMulai(null); }}>
        <text x="30" y="110" fontSize="48">🐈</text><text x="125" y="120" fontSize="52">🚗</text><text x="225" y="100" fontSize="60">🌳</text>
        {[...boxes, ...(draf ? [draf] : [])].map((b, i) => {
          const c = WARNA[LABEL.indexOf(b.label)];
          return <g key={i}><rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={c} strokeWidth="2" /><text x={b.x} y={Math.max(9, b.y - 3)} fontSize="10" fill={c}>{b.label}</text></g>;
        })}
      </svg>
      <details className="mt-2"><summary>Hasil JSON ({boxes.length} kotak)</summary><pre className="overflow-x-auto text-sm">{JSON.stringify(boxes, null, 2)}</pre></details>
    </section>
  );
}
