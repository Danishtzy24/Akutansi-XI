# Akuntansi — Kelas XI · Semester 1

Situs materi statis (vanilla TypeScript + Vite) untuk Akuntansi kelas XI semester ganjil,
shell yang sama dengan sit mapel lain (bind/bing/pkk/mtk/mandarin), nuansa **hijau emerald**.

## Isi
- 5 bab sesuai bagian naskah ASS: Akuntansi Keuangan · Dagang & Manufaktur · Komputer Akuntansi (MYOB) · Pemerintahan Daerah · Perpajakan
- 21 topik (per bab: inti cepat + cara menjawab, analisis kasus, tabel, kotak jebakan soal)
- 44 soal latihan berpembahasan: 39 PG (posisi kunci diacak) + 4 PGK pilih-semua (kredit parsial) + 1 Benar/Salah
- **Asesmen Sumatif (ASS) 40 soal HOTS** verbatim dari naskah "ASS Ganjil 2026 — Teori Akuntansi XI" (5 opsi A–E): Bagian I Keuangan 1–8, II Dagang & Manufaktur 9–16, III MYOB 17–24, IV Pemerintahan 25–32, V Perpajakan 33–40 — urutan soal tetap sesuai naskah, direset penuh setelah dinilai
- **Latihan UAS 30 soal** verbatim dari naskah "Latihan UAS Konsentrasi Akuntansi XI", urutan tetap sesuai naskah
- Kuis campuran 12 soal acak dari semua bab, latihan per bab, pencarian materi (Ctrl+K), tema terang/gelap, progress tersimpan di localStorage

## Perintah
- `npm install`
- `npm run dev` — pengembangan
- `npm run build` — typecheck + build ke `dist/`

## Struktur
- `src/content.ts` — seluruh konten (bab, topik, soal latihan) sebagai satu objek `Course`
- `src/asesmen.ts` — 40 soal ASS Ganjil 2026 (kunci diverifikasi ulang per soal hitungan)
- `src/data.ts` — identitas bab (judul pendek, ikon, tone) + urutan 30 soal Latihan UAS
- `src/app.ts` — router halaman hash + beranda + peta bab + pencarian
- `src/reader.ts` — halaman materi; `src/quiz.ts` — kuis & sesi; `src/ui.ts` / `src/lib.ts` — pranata UI
- `public/assets/` — ilustrasi bab + hero (jpg), favicon; `public/licenses/` — lisensi font OFL

Sumber soal: folder Google Drive kisi-kisi & naskah Akuntansi XI (ASS 40 soal, Latihan UAS 30 soal).
