# Portofolio

## Jalankan di lokal
1. Pasang Node.js 20 atau lebih baru.
2. `npm install`
3. Salin `.env.example` menjadi `.env.local`, lalu isi.
4. `npm run dev`, buka http://localhost:3000 (admin di /admin).

## Deploy ke Vercel
1. Buat repositori GitHub, lalu unggah isi folder ini (termasuk package-lock.json).
2. GitHub > Settings > Developer settings > Fine-grained tokens. Pilih hanya repo ini, izin Contents: Read and write.
3. vercel.com > Add New > Project > impor repo.
4. Isi Environment Variables: ADMIN_PASSWORD, GITHUB_TOKEN, GITHUB_REPO (username/nama-repo), GITHUB_BRANCH.
5. Klik Deploy.

## Foto, CV, gambar
Unggah ke folder `public/`, lalu isi path di admin, misalnya `/foto.jpg`.
Kolom slug proyek harus unik, tanpa spasi.
