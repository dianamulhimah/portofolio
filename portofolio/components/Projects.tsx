"use client";
import Link from "next/link";
import { useState } from "react";
import c from "@/data/content.json";

export default function Projects() {
  const [f, setF] = useState("Semua");
  const [q, setQ] = useState("");
  const tampil = c.proyek.filter((p) => (f === "Semua" || p.kategori === f) && `${p.judul} ${p.tools}`.toLowerCase().includes(q.toLowerCase()));
  const kategori = ["Semua", ...new Set(c.proyek.map((p) => p.kategori))];
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-4">
        {kategori.map((k) => (
          <button key={k} aria-pressed={f === k} className={`btn ${f === k ? "solid" : ""}`} onClick={() => setF(k)}>{k}</button>
        ))}
      </div>
      <input type="search" aria-label="Cari proyek" placeholder="Cari judul atau tools" value={q} onChange={(e) => setQ(e.target.value)} />
      {!tampil.length && <p className="mute py-3">Tidak ada proyek yang cocok. Ubah kata kunci atau filter.</p>}
      <ul className="grid gap-5 sm:grid-cols-2">
        {tampil.map((p) => (
          <li key={p.slug} className="kartu">
            {p.gambar && <Link href={`/proyek/${p.slug}`} className="bingkai"><img src={p.gambar} alt={p.judul} loading="lazy" /></Link>}
            <h3 className="text-lg"><Link href={`/proyek/${p.slug}`}>{p.judul}</Link></h3>
            <p className="mute">{p.kategori}</p>
            <details><summary>Ringkasan</summary><p>{p.masalah}</p><p>{p.hasil}</p></details>
          </li>
        ))}
      </ul>
    </>
  );
}
