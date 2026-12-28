"use client";
import { useState } from "react";
// Data contoh (fiktif) untuk demo
const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"];
const DATA: Record<string, number[]> = {
  Elektronik: [42, 38, 51, 47, 60, 66],
  Fashion: [30, 45, 58, 72, 49, 41],
  Makanan: [25, 28, 35, 44, 39, 46],
};

export default function Dashboard() {
  const [kategori, setKategori] = useState("Semua");
  const [urut, setUrut] = useState(false);
  const [pilih, setPilih] = useState("");
  const rows = BULAN.map((b, i) => ({ b, n: kategori === "Semua" ? Object.values(DATA).reduce((s, v) => s + v[i], 0) : DATA[kategori][i] }));
  if (urut) rows.sort((a, z) => z.n - a.n);
  const total = rows.reduce((s, r) => s + r.n, 0);
  const max = Math.max(...rows.map((r) => r.n));
  const puncak = rows.find((r) => r.n === max)!;
  const aktif = rows.find((r) => r.b === pilih);
  return (
    <section><h2>Coba analisis data</h2>
      <p className="mute mb-3">Penjualan contoh (data fiktif, juta rupiah). Pilih kategori atau klik batang.</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {["Semua", ...Object.keys(DATA)].map((k) => <button key={k} className={`btn ${kategori === k ? "solid" : ""}`} aria-pressed={kategori === k} onClick={() => setKategori(k)}>{k}</button>)}
        <button className="btn" aria-pressed={urut} onClick={() => setUrut(!urut)}>{urut ? "Urutkan per bulan" : "Urutkan terbesar"}</button>
      </div>
      <p>Total {total}, rata-rata {(total / rows.length).toFixed(1)}, tertinggi {puncak.b} ({max}).</p>
      <div className="mt-3">
        {rows.map((r) => (
          <button key={r.b} className="flex w-full items-center gap-3 py-1 cursor-pointer" onClick={() => setPilih(r.b)}>
            <span className="w-10 text-left">{r.b}</span>
            <span className="flex-1"><span className="block h-5 rounded transition-all duration-500" style={{ width: `${(r.n / max) * 100}%`, background: "var(--ac)", opacity: pilih && pilih !== r.b ? 0.45 : 1 }} /></span>
            <span className="w-10 text-right">{r.n}</span>
          </button>
        ))}
      </div>
      {aktif && <p role="status" className="mt-2">{aktif.b}: {aktif.n} juta, {((aktif.n / total) * 100).toFixed(1)}% dari total.</p>}
    </section>
  );
}
