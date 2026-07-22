# susunan folder

06-mapel-nuxtui/
├── content/                     # Data Materi Ajar (Markdown / MDX)
│   ├── 1.kelas-10/
│   │   ├── 1.pengenalan-ik/
│   │   │   └── index.md
│   │   ├── 2.berpikir-komputasional/
│   │   │   └── index.md
│   │   └── 3.algoritma-pemrograman/
│   │       ├── 1.konsep-dasar.md
│   │       └── 2.praktik-python.md
│   └── 2.kelas-11/
│       ├── 1.algoritma-lanjut/
│       │   └── index.md
│       └── 2.analisis-data/
│           └── index.md
│
├── app/                         # Source Code Aplikasi Nuxt 4
│   ├── components/              # Komponen Reusable
│   │   ├── docs/                # Komponen Khusus Web Docs
│   │   │   ├── DocsHeader.vue   # Header & Navbar
│   │   │   ├── DocsSidebar.vue  # Navigasi Hierarki Materi
│   │   │   ├── DocsToc.vue      # Table of Contents (Daftar Isi Halaman)
│   │   │   └── DocsFooter.vue   # Footer Navigasi (Prev/Next Artikel)
│   │   └── content/             # Komponen Kustom di Dalam Markdown
│   │       ├── Callout.vue      # Box Informasi/Warning
│   │       └── CodeRunner.vue   # Playground / Runner Kode Sederhana
│   │
│   ├── layouts/                 # Layout Aplikasi
│   │   ├── default.vue          # Layout Utama (Full Width)
│   │   └── docs.vue             # Layout Khusus Dokumentasi (Sidebar + Content + ToC)
│   │
│   ├── pages/                   # Routing Halaman
│   │   ├── index.vue            # Landing Page Modul Ajar
│   │   └── docs/[...slug].vue   # Dynamic Route Catch-All untuk Materi Docs
│   │
│   ├── composables/             # Logic Reusable
│   │   └── useNavigation.ts     # Ambil Hirarki Menu dari Content
│   │
│   └── app.vue                  # Root Application Component
│
├── public/                      # Asset Statis (Gambar, PDF, Media)
│   └── images/
│       └── materi/
│
├── nuxt.config.ts               # Konfigurasi Utama Nuxt
└── package.json