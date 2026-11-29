# JTS · Jasa Tetap Serius (prototype redesign)

Prototype redesign untuk jtserius.com: beranda (`/`) dan halaman join (`/gabung`).

## Menjalankan

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Mengubah isi

Semua data ada di [`lib/site.ts`](lib/site.ts):

- `event`: nama event dan tanggal mulai/selesai (dipakai countdown)
- `sampleRate`: kurs contoh untuk kalkulator harga
- `groups[].href`: **link undangan grup WhatsApp** (masih placeholder)
- `contact`: nomor telepon & info rekening (masih placeholder)
- `social`: link Instagram, TikTok, Facebook, YouTube, Shopee
- `steps`, `ruleGroups`, `keyRules`, `faqs`: alur belanja, 11 aturan, FAQ

Panduan visual ada di [`DESIGN.md`](DESIGN.md).
