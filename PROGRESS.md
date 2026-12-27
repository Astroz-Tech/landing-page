# Progress — Astroz landing page

Status: **ditunda** (belum di-commit). Semua perubahan ada di working tree,
`main` masih di `bacb2da`.

Verifikasi terakhir: `npx --no-install astro check` → 41 berkas, 0 error / 0 warning /
0 hint. `npx --no-install astro build` → 6 halaman, lolos.

Catatan toolchain: `bun` tidak ada di PATH mesin ini, jadi gate dijalankan dengan
`npx --no-install astro ...` yang memakai binary di `node_modules` (Astro versi sama
dengan yang di-lock `bun.lock`).

---

## 1. Home — section blog & social

Selesai.

| Berkas | Perubahan |
|---|---|
| `src/components/molecules/blog-card.astro` | **baru.** Kartu blog: meta `BLOG · <tanggal>`, judul, summary clamp-2, baris panah, lalu media frame di **bawah** teks. |
| `src/pages/index.astro` | Section `FROM THE FEED` + `SocialCard` + `getSocialPosts` dibuang. Blog jadi satu grid `md:grid-cols-2 xl:grid-cols-3`. `ContactCta` dipakai menggantikan markup CTA inline. |
| `src/components/molecules/contact-cta.astro` | **baru.** Panel CTA home diangkat jadi komponen (dipakai home + about). Props `heading`, `label`. |
| `src/lib/blog.ts` | Tambah `getBlogImage(entry)` — frontmatter `image` menang, kalau kosong ambil gambar pertama di body MDX (`<img src>` atau `![alt](src)`), hanya path `/blog/images/...`. |
| `src/content.config.ts` | Field opsional `image` di skema blog (harus mulai `/blog/images/`); koleksi `social` dihapus. |
| `public/blog/small-business-innovation.mdx` | Tambah `image: "/blog/images/small-business-innovation.webp"`. |
| `src/styles/global.css` | Utility `.media-hatch` (hatch 45° dari `var(--border)`). |

Intro section blog: `Write-ups from workshops, builds, and decisions we got wrong.`
→ `Field notes from the work: what we researched, what we tested, and what we learned
along the way.`

Dihapus: `src/lib/social.ts`, `src/components/molecules/social-card.astro`,
`public/social/` (3 MDX + 3 JPG). `src/components/atoms/social-icon.astro` tetap
(dipakai footer + about).

## 2. Navbar & halaman About

Selesai, kecuali poin terbuka di bawah.

| Berkas | Perubahan |
|---|---|
| `src/components/organisms/site-header.astro` | Nav: Home, **About**, Blog, Projects. `MobileNav` ikut otomatis. |
| `src/pages/about.astro` | **baru.** Halaman About berkarakter editorial, bukan meniru band home. |
| `src/pages/og/[...slug].png.ts` | Entri `about` → `/og/about.png` (sudah dicek isinya: ASTROZ / ABOUT US / astroz.org). |
| `public/about/origin.jpg` | Ilustrasi dari user, 1400×788, 194 KB (dikompres dari PNG 3 MB). |

### Struktur `/about` (final)

1. **Hero** — eyebrow `ABOUT US`, H1 "It began with three different paths into
   technology.", lead, plus **tabel fakta** di kanan: `FOUNDED · AUG 2026`,
   `FOUNDERS · 03`, `FORM · STARTUP + COMMUNITY`.
2. **Gambar asal-usul** full-width + caption mono.
3. **Rail bab sticky** (`CHAPTERS` 01–04) di kiri, hanya `md` ke atas.
4. **01 THE BEGINNING** — prosa satu kolom 65ch.
5. **02 THREE PATHS** — baris editorial bertumpuk (bukan kartu 3 kolom):
   monogram + tahun di kolom kiri 8rem, paragraf di kanan, hairline antar entri.
6. **03 THE FOUNDING** — angka raksasa `08.2026`, prosa, satu pull quote.
7. **04 WHAT WE BELIEVE** — `<dl>` baris: nomor / judul / isi, hairline antar baris.

Nama founder diinisialkan 2 huruf: **AX** (2023), **PU** (2023), **HA** (ONGOING).
Hanya ada satu elemen monogram per founder (sempat dobel: kotak + heading, sudah
diperbaiki).

`FIND US` dan `GET IN TOUCH` sudah **dihapus** dari About sesuai permintaan —
About sekarang murni tentang perusahaan. Diverifikasi di `dist/about/index.html`:
`FIND US` 0×, `GET IN TOUCH` 0×, tombol `Email us` 0×.

## 3. Dokumentasi

`DESIGN.md` sudah diperbarui: route jadi 4 (Home, About, Blog, Projects), nav
desktop+mobile, blok **9.2 About** (baru, sesuai struktur final), penomoran 9.3–9.6,
anatomi kartu blog (gambar di bawah teks) + intro baru, file map, judul per route,
checklist acceptance.

**`AGENTS.md` TIDAK tersentuh.** Empat percobaan ditolak sistem:
`BLOCKED: write to protected agent-instruction file(s) (AGENTS.md) approval prompt
timed out`. Aturan: prompt timeout = bukan izin, dan tidak boleh dialihkan lewat
terminal. Yang masih usang di sana:

- §1 `Three top-level routes only: Home, Blog, Projects`
- §5 daftar `molecules` (masih `social-card`), `lib` (masih `social`),
  `public/social/*.mdx` + `social/images/*`
- §8 `defines blog, projects, and social` + paragraf frontmatter social

Perlu ditulis manual atau approve prompt-nya saat muncul.

---

## Verifikasi yang benar-benar dijalankan

Bukan hanya build hijau — semua klaim di bawah diukur dari `dist/` dan DOM browser
(Chrome headless via CDP), bukan dari ringkasan build.

| Cek | Hasil |
|---|---|
| `astro check` | 41 berkas, 0 error / 0 warning / 0 hint |
| `astro build` | 6 halaman; `dist/about/` = `index.html` + `origin.jpg` (240 KB) |
| `dist/index.html` | `FROM THE BLOG` 1×, `FROM THE FEED` 0×, kartu: media frame di bawah arrow row (posisi terukur 2955 vs 3012), img natural 1400×788 |
| Urutan section About | ABOUT US → THE BEGINNING → THREE PATHS → THE FOUNDING → WHAT WE BELIEVE → (FIND US/CTA dihapus) ✓ terukur dari offset HTML |
| Timeline/monogram | 3 `<li>`, monogram tunggal per founder (`AX`, `PU`, `HA`) |
| Overflow 360px & 390px | `scrollWidth == clientWidth == 360`, **nol** elemen dengan `right > clientWidth`, di `/`, `/about`, `/blog` |
| Dot timeline (versi lama) | `dotLeft 24 == olLeft 24` di 390px |
| Kontras (canvas-resolved oklch, dark) | hero/lead 7.37, fact label 7.37, fact value 17.52, caption 7.37, body 7.18, founder body 7.37, belief 7.37, rail 7.37 — semua ≥ AA 4.5 |
| Kontras (light) | tahun 5.61, nama 16.48, body & caption 5.95 — semua ≥ AA |
| Gambar | served 200, 194038 byte, `naturalWidth/Height` = 1400×788 |
| route /about | 200, canonical `https://astroz.org/about/`, `aria-current="page"` di nav About |

### Jebakan yang ditemui (jangan diulang)

- **Patch "approximately matched" mendarat di blok salah.** `patch` ke
  `src/content.config.ts` masuk ke blok `social` dan membuang baris
  `export const collections`. Aturan: untuk `content.config.ts` jangan pakai `patch`,
  tulis ulang dengan `write_file`.
- **Kelas placeholder statis menimpa gambar asli.** `media-hatch` sempat menempel
  tanpa syarat sehingga pola hatch menutupi foto; sekarang
  `class:list={[base, !image && "media-hatch"]}`.
- **Screenshot `chrome --screenshot` menyesatkan.** Beberapa kali terbaca "overflow
  parah" / "pill menutupi judul" / "teks terpotong" — semuanya artefak capture
  (sticky header ikut tergambar di tengah, jendela tidak selebar yang diminta).
  Probe DOM membuktikan sebaliknya. **Selalu ukur `scrollWidth`/`getBoundingClientRect`,
  jangan percaya bacaan screenshot.**
- **Parser kontras membaca `oklch()` sebagai angka mentah** → rasio 1.01 palsu.
  Resolve warna lewat canvas 1×1 (`fillStyle` + `getImageData`) sebelum hitung
  luminans.
- **`public/ilustrasisejarah.png`** yang user taruh = duplikat gambar yang sama
  (korelasi 0,99996) dan tidak dirujuk kode. Sudah dihapus; dipakai
  `public/about/origin.jpg`.

---

## Yang masih terbuka

1. **`AGENTS.md`** — lihat §3 di atas; diblokir approval.
2. **Commit.** Belum ada apa pun yang di-commit; semua di working tree.
3. **Pemeriksaan visual terakhir `THREE PATHS`** — ukuran sudah benar
   (`maxRight` 1161 < tepi kontainer 1177, measure 62ch), tapi bacaan vision untuk
   screenshot terakhir gagal karena rate limit, jadi belum ada konfirmasi visual
   resmi. Perlu sekali lihat mata sendiri.
4. **Sisa artefak dev**: `public/Downloads.zip` ada di `public/` dan ikut tersalin
   ke `dist/`. Bukan bagian dari pekerjaan ini, tapi layak dihapus/hapus dari repo.
5. **Copy About berbahasa Inggris** (aturan situs: satu bahasa). Naskah asli user
   berbahasa Indonesia, dipadatkan, tanpa menambah fakta baru. Kalau ada kalimat yang
   terlalu ringkas atau nadanya kurang pas, perlu dikoreksi.
