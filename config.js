/* REBRAND: ganti nama/tagline/warna di sini. Fitur dari _engine (dibagi). */
window.APP = {
  "id": "planner-Capital",
  "nama": "Capital",
  "tagline": "Uang yang tenang, hidup yang terarah",
  "logo": "",
  "modul": [
    "beranda",
    "fokus",
    "checklist",
    "ritme",
    "anggaran",
    "langganan",
    "utang",
    "impian",
    "sasaran",
    "kalender",
    "pustaka",
    "jurnal",
    "catatan",
    "tinjau",
    "skor",
    "tantangan",
    "pencapaian",
    "cetak",
    "panduan"
  ],
  "labels": {
    "beranda": "Beranda",
    "fokus": "Fokus Hari Ini",
    "checklist": "Checklist & Tugas",
    "ritme": "Ritme",
    "sasaran": "Sasaran",
    "kalender": "Kalender",
    "pustaka": "Pustaka",
    "jurnal": "Jurnal",
    "catatan": "Catatan",
    "tinjau": "Tinjauan",
    "skor": "Skor Finansial",
    "tantangan": "Tantangan",
    "pencapaian": "Pencapaian",
    "cetak": "Studio Cetak",
    "panduan": "Panduan",
    "anggaran": "Anggaran",
    "langganan": "Tagihan Rutin",
    "utang": "Lunas Utang",
    "impian": "Tabungan Impian"
  },
  "navGroups": [
    {
      "label": "Hari Ini",
      "ids": [
        "beranda",
        "fokus",
        "checklist",
        "ritme"
      ]
    },
    {
      "label": "Uang",
      "ids": [
        "anggaran",
        "langganan",
        "utang",
        "impian"
      ]
    },
    {
      "label": "Rencana",
      "ids": [
        "sasaran",
        "kalender",
        "pustaka"
      ]
    },
    {
      "label": "Refleksi",
      "ids": [
        "jurnal",
        "catatan",
        "tinjau"
      ]
    },
    {
      "label": "Progres",
      "ids": [
        "skor",
        "tantangan",
        "pencapaian",
        "cetak",
        "panduan"
      ]
    }
  ],
  "ai": {
    "provider": "gemini",
    "model": "gemini-2.0-flash"
  },
  "spec": {
    "onboardHabits": [
      {
        "nama": "Catat semua pengeluaran",
        "domain": "hemat",
        "p": 0.8
      },
      {
        "nama": "No-spend / tahan checkout",
        "domain": "hemat",
        "p": 0.5
      },
      {
        "nama": "Sisihkan tabungan harian",
        "domain": "nabung",
        "p": 0.7
      },
      {
        "nama": "Cek saldo & budget",
        "domain": "hemat",
        "p": 0.75
      },
      {
        "nama": "Bawa bekal / kopi rumah",
        "domain": "hemat",
        "p": 0.6
      }
    ],
    "onboardRoutine": {
      "nama": "Rutinitas Pagi",
      "waktu": "pagi",
      "items": [
        "Mulai dengan tenang",
        "Tetapkan 1 niat utama",
        "Siapkan yang dibutuhkan hari ini"
      ]
    },
    "habitPacks": [
      {
        "nama": "Paket Hemat",
        "icon": "flame",
        "warna": "#38bdf8",
        "habits": [
          {
            "nama": "Catat semua pengeluaran",
            "domain": "hemat"
          },
          {
            "nama": "No-spend / tahan checkout",
            "domain": "hemat"
          },
          {
            "nama": "Cek saldo & budget",
            "domain": "hemat"
          },
          {
            "nama": "Bawa bekal / kopi rumah",
            "domain": "hemat"
          }
        ]
      },
      {
        "nama": "Paket Menabung",
        "icon": "flame",
        "warna": "#4ade80",
        "habits": [
          {
            "nama": "Sisihkan tabungan harian",
            "domain": "nabung"
          }
        ]
      },
      {
        "nama": "Paket Tambah Cuan",
        "icon": "flame",
        "warna": "#fbbf24",
        "habits": [
          {
            "nama": "Baca 1 tips finansial",
            "domain": "cuan"
          }
        ]
      }
    ],
    "goalTemplates": [
      {
        "judul": "Dana darurat Rp15 juta",
        "domain": "nabung",
        "horizon": "tahun",
        "sub": [
          "Otomatiskan transfer 20%",
          "Kurangi 2 langganan",
          "Jual barang nganggur",
          "Capai Rp5jt → Rp10jt → Rp15jt"
        ]
      },
      {
        "judul": "Lunasi paylater & pinjol",
        "domain": "lunas",
        "horizon": "kuartal",
        "sub": [
          "List semua utang + bunga",
          "Bayar bunga tertinggi dulu",
          "Stop pemakaian baru"
        ]
      },
      {
        "judul": "Side income Rp2jt/bulan",
        "domain": "cuan",
        "horizon": "tahun",
        "sub": [
          "Pilih 1 skill dijual",
          "Ambil klien pertama"
        ]
      }
    ],
    "kind": "finance",
    "kindLabel": "keuangan pribadi",
    "scoreLabel": "Skor Finansial",
    "wheelLabel": "Roda Keuangan",
    "heroTitle": "Setiap rupiah punya tugas.<br>Kamu yang menentukan.",
    "heroSub": "Kebiasaan uang kecil hari ini menabung ketenangan besok.",
    "niatPh": "Fokus keuangan hari ini… mis. Tahan jajan impulsif",
    "domains": [
      {
        "key": "nabung",
        "label": "Menabung",
        "color": "#4ade80"
      },
      {
        "key": "hemat",
        "label": "Hemat",
        "color": "#38bdf8"
      },
      {
        "key": "lunas",
        "label": "Bebas Utang",
        "color": "#fb7185"
      },
      {
        "key": "cuan",
        "label": "Tambah Cuan",
        "color": "#fbbf24"
      },
      {
        "key": "proteksi",
        "label": "Proteksi",
        "color": "#a78bfa"
      }
    ],
    "seedBrain": {
      "nama": "Sahabat",
      "peran": "karyawan yang mau bebas finansial",
      "musim": "Tahun Sehat Keuangan",
      "nilai": [
        "disiplin",
        "keluarga",
        "kebebasan"
      ],
      "fokus": "bangun dana darurat & lunasi paylater",
      "tantangan": "bocor halus jajan online"
    },
    "seedHabits": [
      {
        "nama": "Catat semua pengeluaran",
        "domain": "hemat",
        "p": 0.8
      },
      {
        "nama": "No-spend / tahan checkout",
        "domain": "hemat",
        "p": 0.5
      },
      {
        "nama": "Sisihkan tabungan harian",
        "domain": "nabung",
        "p": 0.7
      },
      {
        "nama": "Cek saldo & budget",
        "domain": "hemat",
        "p": 0.75
      },
      {
        "nama": "Bawa bekal / kopi rumah",
        "domain": "hemat",
        "p": 0.6
      },
      {
        "nama": "Baca 1 tips finansial",
        "domain": "cuan",
        "p": 0.55
      }
    ],
    "seedGoals": [
      {
        "judul": "Dana darurat Rp15 juta",
        "domain": "nabung",
        "horizon": "tahun",
        "kenapa": "aman kalau ada kejutan",
        "sub": [
          "Otomatiskan transfer 20%",
          "Kurangi 2 langganan",
          "Jual barang nganggur",
          "Capai Rp5jt → Rp10jt → Rp15jt"
        ],
        "doneN": 1,
        "deadline": "2027-01-21"
      },
      {
        "judul": "Lunasi paylater & pinjol",
        "domain": "lunas",
        "horizon": "kuartal",
        "kenapa": "berhenti bayar bunga",
        "sub": [
          "List semua utang + bunga",
          "Bayar bunga tertinggi dulu",
          "Stop pemakaian baru"
        ],
        "doneN": 2,
        "deadline": "2026-09-23"
      },
      {
        "judul": "Side income Rp2jt/bulan",
        "domain": "cuan",
        "horizon": "tahun",
        "sub": [
          "Pilih 1 skill dijual",
          "Ambil klien pertama"
        ],
        "doneN": 1
      }
    ],
    "checklistTemplates": [
      {
        "jenis": "rutinitas",
        "nama": "Ritual Keuangan Harian",
        "waktu": "malam",
        "icon": "coin",
        "warna": "#12b981",
        "items": [
          "Catat semua pengeluaran hari ini",
          "Cek saldo & anggaran",
          "Tunda 1 pembelian impulsif"
        ]
      },
      {
        "jenis": "proyek",
        "nama": "Rapikan Keuangan 30 Hari",
        "waktu": null,
        "icon": "wallet",
        "warna": "#0ea5b5",
        "items": [
          "Catat semua pengeluaran 1 minggu",
          "Buat anggaran per pos",
          "Setel tabungan otomatis",
          "Lunasi 1 utang terkecil",
          "Bangun dana darurat awal"
        ]
      }
    ],
    "guide": {
      "intro": "Uang yang tenang dimulai dari yang tercatat. Anggaran, utang, dan impian — semuanya di sini.",
      "sub": null,
      "start": [
        {
          "j": "Buat amplop",
          "d": "Di menu Anggaran, buat pos (makan, transport, dll) dengan pagunya."
        },
        {
          "j": "Catat pengeluaran",
          "d": "Tiap habis belanja, catat sebentar. Ini kunci utamanya."
        },
        {
          "j": "Kejar 1 impian",
          "d": "Buka Tabungan Impian, tetapkan 1 target — app hitung nabung/bulan."
        }
      ],
      "faq": [
        {
          "q": "Ribet catat tiap hari?",
          "a": "Cukup 30 detik. Kebiasaan kecil ini yang membuat uangmu ketahuan larinya ke mana."
        }
      ]
    },
    "challenges": [
      {
        "nama": "7 Hari Tanpa Jajan Impulsif",
        "hari": 7,
        "icon": "coin",
        "warna": "#12b981",
        "desc": "Tahan semua pembelian tak terencana."
      },
      {
        "nama": "30 Hari Catat Semua Pengeluaran",
        "hari": 30,
        "icon": "wallet",
        "warna": "#0ea5b5",
        "desc": "Tidak ada transaksi yang lolos."
      }
    ]
  },
  "tema": {
    "theme": "light",
    "vars": {
      "--bg": "#f1faf5",
      "--surface": "#ffffff",
      "--surface2": "#e4f6ee",
      "--ink": "#10312a",
      "--muted": "#5c7d72",
      "--primary": "#12b981",
      "--primary-deep": "#0e9268",
      "--accent": "#5eead4",
      "--on-primary": "#ffffff",
      "--line": "#d9efe4",
      "--line2": "#c4e5d6",
      "--ok": "#34d399",
      "--warn": "#fbbf24",
      "--danger": "#f87171",
      "--font-d": "\"Onest\", sans-serif",
      "--font-b": "\"Plus Jakarta Sans\", sans-serif",
      "--font-m": "\"JetBrains Mono\", monospace"
    }
  },
  "themes": [
    {
      "key": "daun",
      "nama": "Daun Segar",
      "light": true,
      "vars": {
        "--bg": "#f1faf5",
        "--surface": "#ffffff",
        "--surface2": "#e4f6ee",
        "--ink": "#10312a",
        "--muted": "#5c7d72",
        "--primary": "#12b981",
        "--primary-deep": "#0e9268",
        "--accent": "#5eead4",
        "--on-primary": "#ffffff",
        "--line": "#d9efe4",
        "--line2": "#c4e5d6",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    },
    {
      "key": "emas",
      "nama": "Emas Hangat",
      "light": true,
      "vars": {
        "--bg": "#fdf9ef",
        "--surface": "#ffffff",
        "--surface2": "#f6edd6",
        "--ink": "#332a15",
        "--muted": "#867b5f",
        "--primary": "#d99614",
        "--primary-deep": "#b37a10",
        "--accent": "#f5cf5b",
        "--on-primary": "#ffffff",
        "--line": "#eee4cc",
        "--line2": "#e1d2ac",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    },
    {
      "key": "laut",
      "nama": "Laut",
      "light": true,
      "vars": {
        "--bg": "#f0fafb",
        "--surface": "#ffffff",
        "--surface2": "#e0f4f6",
        "--ink": "#0f2e32",
        "--muted": "#5c7d80",
        "--primary": "#0ea5b5",
        "--primary-deep": "#0c8592",
        "--accent": "#5fd4de",
        "--on-primary": "#ffffff",
        "--line": "#d6eef0",
        "--line2": "#c0e2e5",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    },
    {
      "key": "malam",
      "nama": "Hutan Malam",
      "vars": {
        "--bg": "#0a1410",
        "--surface": "#10201a",
        "--surface2": "#16291f",
        "--ink": "#e8f2ea",
        "--muted": "#7d947f",
        "--primary": "#4ade80",
        "--primary-deep": "#16a34a",
        "--accent": "#86efac",
        "--on-primary": "#04160c",
        "--line": "#1c3327",
        "--line2": "#284636",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    }
  ]
};
