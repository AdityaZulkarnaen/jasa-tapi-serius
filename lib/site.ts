/**
 * Satu sumber data untuk seluruh situs JTS.
 * Tim JTS cukup mengubah file ini: tanggal event, kurs, link grup, kontak, aturan.
 * Nilai bertanda PLACEHOLDER wajib diisi dengan data asli sebelum situs dipakai.
 */

export const site = {
  name: "JTS",
  longName: "Jasa Tetap Serius",
  tagline: "Titip belanja langsung dari toko di Jepang.",

  event: {
    title: "LIVE SHOPPING JAPAN",
    // Waktu Indonesia Barat (UTC+7)
    start: "2026-12-01T00:00:00+07:00",
    end: "2026-12-14T23:59:59+07:00",
    label: "1–14 DEC",
  },

  /** PLACEHOLDER: kurs contoh. Kurs resmi diumumkan admin di grup. */
  sampleRate: 105,

  groups: [
    {
      id: "toys",
      name: "Toys & Hobbies",
      kana: "トイ",
      blurb: "Figure, plushie, model kit, mainan, dan barang hobi.",
      // PLACEHOLDER: link undangan grup WhatsApp yang baru
      href: "#link-grup-toys",
    },
    {
      id: "fashion",
      name: "Fashion & Lifestyle",
      kana: "ファッション",
      blurb: "Pakaian, tas, aksesoris, dan barang lifestyle.",
      // PLACEHOLDER: link undangan grup WhatsApp yang baru
      href: "#link-grup-fashion",
    },
  ],

  contact: {
    // PLACEHOLDER: nomor admin
    phoneDisplay: "+62 8xx xxxx xxxx",
    phoneHref: "tel:+628000000000",
    // PLACEHOLDER: rekening pembayaran
    bank: "BCA · No. rekening & nama pemilik diisi tim JTS",
  },

  social: [
    { id: "instagram", label: "Instagram", handle: "@jtserius", href: "https://www.instagram.com/jtserius" },
    { id: "tiktok", label: "TikTok", handle: "@jtserius", href: "https://www.tiktok.com/@jtserius" },
    { id: "facebook", label: "Facebook", handle: "@jtserius", href: "https://www.facebook.com/jtserius" },
    { id: "youtube", label: "YouTube", handle: "JTS TV", href: "https://www.youtube.com/results?search_query=JTS+TV+jtserius" },
    { id: "shopee", label: "Shopee", handle: "JTS Store", href: "https://shp.ee/fztzdpw" },
  ],
} as const;

/** Menu navigasi utama (desktop & burger HP). */
export const navLinks = [
  { href: "/#cara", label: "Cara Belanja", kana: "カイモノ" },
  { href: "/#grup", label: "Grup", kana: "グループ" },
  { href: "/#harga", label: "Hitung Harga", kana: "ネダン" },
  { href: "/#aturan", label: "Aturan", kana: "ルール" },
  { href: "/#faq", label: "FAQ", kana: "シツモン" },
] as const;

export type GroupId = (typeof site.groups)[number]["id"];

/** Alur belanja (by request). Urutan ini memang informasi, jadi angkanya ditampilkan. */
export const steps = [
  {
    kana: "リクエスト",
    title: "Request",
    body: "Bilang di grup: barang apa, di toko mana, dan kira-kira berapa yen.",
    icon: "request",
  },
  {
    kana: "チェック",
    title: "Hunter cek",
    body: "Hunter datang ke tokonya, lalu foto barang dan label harganya.",
    icon: "camera",
  },
  {
    kana: "カクニン",
    title: "Konfirmasi",
    body: "Sesuai? Bilang TAKE. Beda barang atau harga? Jangan di-TAKE.",
    icon: "check",
  },
  {
    kana: "ダン",
    title: "DONE",
    body: "Hunter membelikan barangmu. Statusnya jadi DONE.",
    icon: "done",
  },
  {
    kana: "シハライ",
    title: "Bayar",
    body: "Fullpayment ke rekening BCA JTS paling lambat 1×24 jam setelah DONE.",
    icon: "yen",
  },
  {
    kana: "オトドケ",
    title: "Terima",
    body: "Barang sampai Indonesia. Ambil sebelum 30 hari dan rekam video unboxing.",
    icon: "box",
  },
] as const;

/** 11 aturan asli JTS, dikelompokkan supaya mudah dibaca. Teks mengikuti agreement di situs lama. */
export const ruleGroups = [
  {
    id: "bayar",
    title: "Bayar",
    kana: "シハライ",
    rules: [
      {
        no: 1,
        name: "HOW TO PLAY!",
        text: "Setelah barang yang kalian inginkan dibeli atau di-\"DONE\" oleh hunter, kalian wajib melakukan fullpayment ke rekening BCA JTS.",
      },
      {
        no: 2,
        name: "GAME OVER!",
        text: "Fullpayment ditunggu paling lambat 1×24 jam setelah \"DONE\", atau kamu tidak bisa lanjut bermain di JTS.",
      },
      {
        no: 3,
        name: "BLACKLIST!",
        text: "Bila tidak ada kejelasan pembayaran dalam 15 hari sejak admin memberi tagihan, uang yang sudah masuk hangus dan barang menjadi milik JTS.",
      },
    ],
  },
  {
    id: "harga",
    title: "Harga",
    kana: "ネダン",
    rules: [
      {
        no: 4,
        name: "HARGA BARANG!",
        text: "Hunter menjual sesuai harga di label. Kalau harganya tidak sesuai keinginanmu, jangan TAKE. Harga DONE tidak bisa di-complain bila sudah sesuai label. Hitungannya: ¥ × kurs yang berlaku di JTS = Rupiah.",
      },
    ],
  },
  {
    id: "retur",
    title: "Retur & Barang",
    kana: "ヘンピン",
    rules: [
      {
        no: 9,
        name: "RETUR",
        text: "Barang tidak bisa dikembalikan hanya karena box damage. Box damage mendapat diskon 5–10% (tergantung kerusakan). Claim dilakukan dengan menyetorkan video unboxing.",
      },
      {
        no: 10,
        name: "KEEP BARANG",
        text: "JTS tidak bertanggung jawab atas barang yang hilang atau rusak karena tidak diambil lebih dari 30 hari.",
      },
    ],
  },
  {
    id: "grup",
    title: "Etika Grup",
    kana: "マナー",
    rules: [
      {
        no: 5,
        name: "NO PM!",
        text: "Ada pertanyaan? Tanya di grup WhatsApp atau social media JTS. Tidak diizinkan PM ke hunter, kecuali ada izin langsung dari tim JTS.",
      },
      {
        no: 6,
        name: "NO LEFT GROUP!",
        text: "Khusus yang sudah belanja: tetap stay di grup sampai transaksi selesai, biar komunikasi gampang. Kecuali kamu memang tidak belanja sama sekali.",
      },
      {
        no: 7,
        name: "NO PICTURE POST / WTS AT BATTLEGROUND!",
        text: "Selain reply atau repost gambar dari tim JTS, jangan posting gambar. Tidak boleh promo atau jual beli selain tim JTS & partner selama trip berlangsung.",
      },
      {
        no: 8,
        name: "NO PORN, SARA & POLITIC!",
        text: "Tidak boleh posting hal berbau pornografi, SARA, atau politik di grup WA, demi kenyamanan bersama.",
      },
      {
        no: 11,
        name: "ENJOY THE GAME!",
        text: "Di JTS kamu tidak cuma belanja barang idaman dari Jepang, tapi juga ikut jalan-jalan & hunting bersama. Follow Instagram & FB @jtserius dan subscribe YouTube JTS TV untuk info terbaru.",
      },
    ],
  },
] as const;

/** Ringkasan 4 aturan paling penting untuk beranda. */
export const keyRules = [
  { icon: "clock", big: "1×24", unit: "JAM", text: "Lunasi setelah DONE. Lewat dari itu: GAME OVER." },
  { icon: "tag", big: "¥ = LABEL", unit: "", text: "Harga sesuai label toko. Tidak cocok? Jangan TAKE." },
  { icon: "video", big: "REC", unit: "UNBOXING", text: "Klaim box damage cuma bisa dengan video unboxing." },
  { icon: "box", big: "30", unit: "HARI", text: "Ambil barangmu sebelum 30 hari." },
] as const;

/** FAQ disusun dari agreement. */
export const faqs = [
  {
    q: "Ini lelang? Bisa nego harga?",
    a: "Bukan lelang dan tidak ada nego. Harga = harga di label toko × kurs JTS. Kalau harganya tidak cocok, cukup jangan TAKE.",
  },
  {
    q: "Kalau barang di foto hunter beda sama yang aku mau?",
    a: "Jangan TAKE. Hunter baru membelikan barang setelah kamu konfirmasi, jadi kamu tidak bayar apa-apa untuk barang yang tidak kamu ambil.",
  },
  {
    q: "Kapan aku harus bayar?",
    a: "Setelah barang berstatus DONE, fullpayment paling lambat 1×24 jam. Tidak ada kejelasan 15 hari sejak tagihan: uang hangus dan barang jadi milik JTS.",
  },
  {
    q: "Boleh chat hunter langsung?",
    a: "Tidak, kecuali dapat izin dari tim JTS. Semua pertanyaan lewat grup WhatsApp atau social media JTS.",
  },
  {
    q: "Box-nya penyok waktu sampai, bisa retur?",
    a: "Tidak bisa retur hanya karena box damage, tapi kamu dapat diskon 5–10% tergantung kerusakan. Syaratnya ada video unboxing.",
  },
  {
    q: "Boleh keluar grup setelah belanja?",
    a: "Tunggu sampai transaksimu selesai. Kalau kamu tidak belanja sama sekali, boleh keluar.",
  },
] as const;
