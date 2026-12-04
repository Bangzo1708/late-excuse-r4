// Funniest Late Excuse: One Sentence, Judged — RONDE 4 (pengganti)
// Bounty: u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
// Program: Node stdlib-only, deterministik, tanpa network/random.
// Menulis SATU kalimat alasan telat ke /output/entry.txt (1-199 karakter, satu baris).
//
// ---------------------------------------------------------------------------
// TIGA KANDIDAT (dinilai dengan kriteria juri: 1) benar alasan telat ke
// meeting, 2) eskalasi ke penyebab absurd — makin besar lompatannya makin
// lucu, 3) lelucon mendarat dalam satu kalimat padat dengan twist di akhir,
// 4) segar — hindari klise (macet, alarm rusak, bangun kesiangan),
// 5) detail konkret + ritme percakapan natural.
// Garis lama yang dihindari: R1 sopir Uber ditangkap polisi; R2 smart fridge
// mengunci pintu dapur dan menyandera kunci mobil (skor 53,4%, rank 601/2755);
// R3 robot vacuum menyatakan lorong sebagai TKP kejahatan. Juga dihindari:
// motor vs kerbau, lift ke lantai yang tidak ada, goldfish, "rerouted
// through 2019", dan mekanisme "perangkat pintar mengunci pintu".
// ---------------------------------------------------------------------------
//
// KANDIDAT A — angsa pencuri laptop:
//   "I was late because a goose stole my laptop in the park, flew it onto
//    a passing tour bus, and I had to chase it three stops to get my slides
//    back."
//   Penilaian: tema telat nempel (kejar-kejaran = telat), lompatan absurd
//   besar (angsa -> bus wisata), twist akhir "to get my slides back" cukup
//   kuat, detail konkret ("three stops", "slides"). Kelemahan: punchline-nya
//   soal laptop, bukan soal meeting-nya; ritme agak panjang di tengah.
//
// KANDIDAT B — burung beo tetangga ikut meeting (PILIHAN):
//   "Sorry I'm late — my neighbour's parrot learned my meeting password,
//    joined the call as me, and spent ten minutes arguing with my boss
//    about my own deadlines."
//   Penilaian: PALING nempel tema — alasannya langsung soal meeting itu
//   sendiri (password meeting, join call, bos). Lompatan absurd paling besar
//   dan paling tidak masuk akal: beo menghafal password lalu BERDEBAT dengan
//   bos. Twist akhir paling kuat: "about my own deadlines" — beo itu
//   berdebat soal deadline-ku sendiri, seolah-olah dia yang punya kerjaan.
//   Paling berkesan di pandangan pertama: gambar beo berdebat dengan bos
//   langsung kebayang. Detail konkret ("meeting password", "ten minutes",
//   "my boss", "my own deadlines") + ritme percakapan natural ("Sorry I'm
//   late — ..."). Segar: tidak ada klise, tidak ada perangkat pintar yang
//   mengunci pintu, tidak ada robot vacuum.
//
// KANDIDAT C — kru film salah orang:
//   "I was late because a film crew mistook me for an extra, dressed me as
//    a Victorian chimney sweep, and wouldn't let me leave until the scene
//    wrapped."
//   Penilaian: visual paling kuat ("Victorian chimney sweep" sangat konkret
//   dan lucu dibayangkan), lompatan absurd besar. Kelemahan: twist akhir
//   ("until the scene wrapped") paling lemah dari ketiganya — sekadar
//   penutup, bukan punchline; dan hubungannya dengan meeting paling longgar
//   (tidak ada unsur meeting sama sekali).
//
// KEPUTUSAN: Kandidat B menang di kriteria 1 (langsung soal meeting),
// kriteria 2 (beo berdebat dengan bos = lompatan paling absurd), kriteria 3
// (twist "about my own deadlines" di kata-kata akhir), dan kriteria 5
// (ritme "Sorry I'm late — ..." seperti orang sungguhan ngomong).
// Terverifikasi lokal: kalimat pilihan 157 karakter (dalam batas 1-199),
// satu baris, tanpa newline — lolos gate. Pilihan "ten minutes" sengaja
// dipertahankan: durasi spesifik itu yang bikin adegan beo berdebat dengan
// bos terasa nyata, bukan sekadar "a while".
// ---------------------------------------------------------------------------

import { writeFileSync } from "node:fs";

// Kalimat pilihan — Kandidat B (burung beo tetangga ikut meeting).
const ENTRY =
  "Sorry I'm late — my neighbour's parrot learned my meeting password, " +
  "joined the call as me, and spent ten minutes arguing with my boss " +
  "about my own deadlines.";

// Validasi gate: 1-199 karakter, satu baris, bukan hanya spasi.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-199`);
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
