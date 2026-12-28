import c from "@/data/content.json";
import Dashboard from "@/components/Dashboard";
import Ketik from "@/components/Ketik";
import Anotasi from "@/components/Anotasi";
import Skills from "@/components/Skills";
import CopyEmail from "@/components/CopyEmail";
import Projects from "@/components/Projects";

export default function Home() {
  const p = c.profil;
  return (
    <>
      <nav className="sticky top-0 z-10 flex gap-4 py-3" style={{ background: "var(--bg)" }}>
        <a href="#keahlian">Keahlian</a><a href="#proyek">Proyek</a><a href="#kontak">Kontak</a>
      </nav>
      <header className="py-10 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
        <h1 className="text-4xl sm:text-6xl">{p.nama}</h1>
        <Ketik teks={p.headline} />
        <p className="mute mb-5">{p.lokasi}</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn solid" href="#proyek">Lihat Proyek</a>
          {p.cv && <a className="btn" href={p.cv} download>Unduh CV</a>}
        </div>
      </div>
        {p.foto && <img src={p.foto} alt={p.nama} className="potret" />}
      </header>
      <div className="jalan" aria-hidden="true"><div>{[0, 1].map((i) => <span key={i}>{c.keahlian.map((k) => k.daftar).join(", ")}</span>)}</div></div>
      <section><h2>Tentang Saya</h2><p>{p.ringkasan}</p></section>
      <Skills />
      <Dashboard />
      <Anotasi />
      <section id="proyek"><h2>Proyek</h2><Projects /></section>
      {([["Pengalaman", c.pengalaman], ["Pendidikan", c.pendidikan]] as const).map(([t, list]) => (
        <section key={t}><h2>{t}</h2>
          {list.map((x, i) => (
            <div key={i} className="mb-4"><h3>{x.judul}, {x.instansi}</h3><p className="mute">{x.periode}</p><p>{x.detail}</p></div>
          ))}
        </section>
      ))}
      <section><h2>Sertifikat</h2>
        <ul>{c.sertifikat.map((s, i) => <li key={i}>{s.tautan ? <a href={s.tautan}>{s.nama}</a> : s.nama}, <span className="mute">{s.penerbit}</span></li>)}</ul>
      </section>
      <section id="kontak"><h2>Kontak</h2>
        <div className="flex flex-wrap gap-4">
          <a href={`mailto:${p.email}`}>{p.email}</a><a href={p.linkedin}>LinkedIn</a><a href={p.github}>GitHub</a><CopyEmail email={p.email} />
        </div>
      </section>
    </>
  );
}
