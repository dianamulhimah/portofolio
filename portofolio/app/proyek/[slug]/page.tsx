import Link from "next/link";
import { notFound } from "next/navigation";
import c from "@/data/content.json";

export const generateStaticParams = () => c.proyek.map((p) => ({ slug: p.slug }));

export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = c.proyek.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="py-6">
      <Link href="/#proyek">Kembali ke proyek</Link>
      <h1 className="text-4xl my-4">{p.judul}</h1>
      {p.gambar && <img src={p.gambar} alt={p.judul} className="max-w-full mb-6" />}
      {([["Masalah", p.masalah], ["Data", p.data], ["Proses", p.proses], ["Tools", p.tools], ["Hasil", p.hasil]]).map(([j, isi]) => (
        <section key={j}><h2>{j}</h2><p className="whitespace-pre-line">{isi}</p></section>
      ))}
      {p.tautan && <a className="btn" href={p.tautan}>Buka GitHub/demo</a>}
    </article>
  );
}
