import { createHash, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

const hash = (s: string) => createHash("sha256").update(s).digest();
const balas = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const { password, content, sha } = await req.json();
  const { ADMIN_PASSWORD, GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH = "main" } = process.env;
  if (!ADMIN_PASSWORD || !GITHUB_TOKEN || !GITHUB_REPO) return balas("Environment variable belum lengkap", 500);
  if (!timingSafeEqual(hash(String(password)), hash(ADMIN_PASSWORD))) {
    await new Promise((r) => setTimeout(r, 1500));
    return balas("Kata sandi salah", 401);
  }
  const url = `https://api.github.com/repos/${GITHUB_REPO}/contents/data/content.json`;
  const headers = { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: "application/vnd.github+json" };

  if (!content) {
    const r = await fetch(`${url}?ref=${GITHUB_BRANCH}`, { headers, cache: "no-store" });
    if (!r.ok) return balas("Gagal membaca dari GitHub", 502);
    const f = await r.json();
    return NextResponse.json({ content: JSON.parse(Buffer.from(f.content, "base64").toString()), sha: f.sha });
  }
  const r = await fetch(url, {
    method: "PUT", headers,
    body: JSON.stringify({ message: "Ubah konten lewat admin", branch: GITHUB_BRANCH, sha,
      content: Buffer.from(JSON.stringify(content, null, 2)).toString("base64") }),
  });
  if (!r.ok) return balas("Gagal menyimpan. Muat ulang halaman lalu coba lagi.", 502);
  return NextResponse.json({ sha: (await r.json()).content.sha });
}
