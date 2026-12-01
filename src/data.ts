import { COURSE } from './content';
import type { Chapter, LessonSection } from './types';

/* ---------- identitas bab ---------- */
export const SHORT_TITLES: Record<number, string> = {
  1: 'Akuntansi Keuangan',
  2: 'Dagang & Manufaktur',
  3: 'Komputer Akuntansi (MYOB)',
  4: 'Pemerintahan Daerah',
  5: 'Perpajakan',
};
export const BAB_ICONS: Record<number, string> = {
  1: 'columns', 2: 'ship', 3: 'table',
  4: 'landmark', 5: 'note',
};
const TONES = ['blue', 'teal', 'violet'] as const;
export type Tone = 'blue' | 'teal' | 'violet';
export const toneOf = (n: number): Tone => TONES[(n - 1) % TONES.length];
export const pad = (n: number) => String(n).padStart(2, '0');
export const babImg = (n: number) => `./assets/bab-${n}.jpg`;
export const shortTitleOf = (n: number) => SHORT_TITLES[n] ?? chapterById(n)?.title ?? '';

/** urutan 30 soal Latihan UAS mengikuti naskah PDF (nomor 1–30). */
export const UAS30: string[] = [
  'L1-01', // 1  periodik: pembelian kredit
  'L2-01', // 2  2/10, n/30
  'L2-02', // 3  FOB Destination
  'L2-03', // 4  HPP
  'L1-02', // 5  retur perpetual
  'L1-03', // 6  neraca saldo setelah penutupan
  'L1-04', // 7  PSAK karakteristik fundamental
  'L1-05', // 8  penyusutan garis lurus
  'L1-06', // 9  write-off metode cadangan
  'L1-07', // 10 arus kas investasi
  'L1-08', // 11 pendapatan akrual
  'L1-09', // 12 goodwill
  'L4-01', // 13 pendapatan-LO
  'L4-02', // 14 LRA
  'L4-03', // 15 belanja modal 12 bulan
  'L4-04', // 16 penerimaan pembiayaan
  'L4-05', // 17 basis kas menuju akrual
  'L4-06', // 18 entitas pelaporan
  'L3-01', // 19 modul Purchases
  'L3-02', // 20 kode pajak PPN
  'L3-03', // 21 kas kecil
  'L3-04', // 22 koreksi Transaction Journal
  'L3-05', // 23 Card File
  'L3-06', // 24 Enter Sales perpetual
  'L5-01', // 25 PPh
  'L5-02', // 26 PPh Pasal 21
  'L5-03', // 27 PPN kurang bayar
  'L5-04', // 28 PPh Pasal 23
  'L5-05', // 29 angsuran PPh 25
  'L5-06', // 30 PPh Pasal 29
];

export const chapters = COURSE.chapters;
export { COURSE };
export const chapterById = (n: number) => COURSE.chapters.find(c => c.id === n);
export const questionsOf = (n: number) => COURSE.questions.filter(q => q.group === n);
export const Q_MAP = new Map(COURSE.questions.map(q => [q.id, q]));
/** kelompok bab yang punya soal (untuk latihan campuran). */
export const QGROUPS = [...new Set(COURSE.questions.map(q => q.group))].sort((a, b) => a - b);

/* ---------- teks ---------- */
export const strip = (s: string) => String(s ?? '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&(?:#39|apos);/g, "'")
  .replace(/\s+/g, ' ').trim();
export const plainIntro = (c: Chapter) => {
  const t = strip(c.intro) || (c.example ? `Contoh khas: ${strip(c.example)}` : strip(c.subtitle));
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export const bodyOf = (s: LessonSection) => s.lead;
/** chips dari subtitel bab (dokumen · jurnal · neraca lajur · …). */
export const termsOf = (c: Chapter): string[] => c.subtitle.split(/[·,]/).map(t => t.trim()).filter(Boolean);
export const conceptOf = (_s: LessonSection): null => null;
/** paragraf pertama lead, untuk kartu ringkasan di peta bab. */
export function gistOf(s: LessonSection): string {
  const m = s.lead.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  let t = strip(m ? m[1] : s.lead);
  return t.length > 190 ? t.slice(0, 187).replace(/\s+\S*$/, '') + '…' : t;
}

/* ---------- cek pemahaman per bab ---------- */
/** 3 soal pertama tanpa bacaan panjang dipakai untuk cek pemahaman; latihan memakai semua. */
export const cekOf = (n: number) => questionsOf(n).filter(q => !q.text).slice(0, 3);

/* ---------- nomor & href ---------- */
export const secHref = (chId: number, secId: string) => `#/bab/${chId}/materi/${secId}`;
export const babHref = (n: number, tab: 'ringkas' | 'materi' | 'latihan' = 'ringkas') => tab === 'ringkas' ? `#/bab/${n}` : `#/bab/${n}/${tab}`;

export const COURSE_STATS = {
  bab: COURSE.counts.chapters,
  topik: COURSE.counts.sections,
  soal: COURSE.counts.questions,
};
