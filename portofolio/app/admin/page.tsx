"use client";
import { useState } from "react";
import awal from "@/data/content.json";

type V = any;
const kosong = (v: V): V => typeof v === "string" ? "" : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, kosong(x)]));

function Field({ label, value, onChange }: { label: string; value: V; onChange: (v: V) => void }) {
  if (typeof value === "string")
    return <label className="block mb-2">{label}<textarea rows={value.length > 60 ? 3 : 1} value={value} onChange={(e) => onChange(e.target.value)} /></label>;
  if (Array.isArray(value)) {
    const contoh = (awal as V)[label]?.[0] ?? value[0];
    return (
      <fieldset className="mb-6"><legend className="text-xl font-bold">{label}</legend>
        {value.map((x, i) => (
          <div key={i} className="border-b py-3">
            <Field label={`${label} ${i + 1}`} value={x} onChange={(n) => onChange(value.map((o, j) => (j === i ? n : o)))} />
            <button className="btn" onClick={() => confirm("Hapus item ini?") && onChange(value.filter((_, j) => j !== i))}>Hapus</button>
          </div>
        ))}
        {contoh && <button className="btn mt-2" onClick={() => onChange([...value, kosong(contoh)])}>Tambah {label}</button>}
      </fieldset>
    );
  }
  return (
    <fieldset className="mb-4"><legend className="font-bold">{label}</legend>
      {Object.entries(value).map(([k, x]) => <Field key={k} label={k} value={x} onChange={(n) => onChange({ ...value, [k]: n })} />)}
    </fieldset>
  );
}

export default function Admin() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<V>(null);
  const [sha, setSha] = useState("");
  const [pesan, setPesan] = useState("");
  const [sibuk, setSibuk] = useState(false);

  async function kirim(content?: V) {
    setSibuk(true); setPesan("Memproses...");
    try {
      const r = await fetch("/api/admin", { method: "POST", body: JSON.stringify({ password, content, sha }) });
      const j = await r.json();
      if (!r.ok) return setPesan(j.error);
      setSha(j.sha);
      if (j.content) setData(j.content);
      setPesan(content ? "Tersimpan. Situs diperbarui setelah deploy Vercel selesai." : "");
    } catch { setPesan("Koneksi gagal. Coba lagi."); }
    finally { setSibuk(false); }
  }

  if (!data) return (
    <form onSubmit={(e) => { e.preventDefault(); kirim(); }}>
      <h1 className="text-3xl my-4">Admin</h1>
      <label>Kata sandi<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button className="btn solid mt-3" disabled={sibuk}>Masuk</button>
      <p role="status">{pesan}</p>
    </form>
  );
  return (
    <>
      <h1 className="text-3xl my-4">Edit konten</h1>
      {Object.entries(data).map(([k, v]) => <Field key={k} label={k} value={v} onChange={(n) => setData({ ...data, [k]: n })} />)}
      <button className="btn solid" disabled={sibuk} onClick={() => kirim(data)}>Simpan</button>
      <p role="status">{pesan}</p>
    </>
  );
}
