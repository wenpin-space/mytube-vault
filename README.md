# MyTube Vault

Playlist YouTube pribadi yang **tidak bergantung akun YouTube**. Ganti akun (misalnya karena rotasi family sharing tiap 2 bulan) tidak berpengaruh — playlist disimpan di browser dan dibackup otomatis ke **GitHub Gist private** milikmu.

Vanilla JavaScript (ES modules), tanpa build step, tanpa backend. Tinggal taruh di hosting statis mana pun.

---

## Fitur

**Playlist & video**
- Tambah video dari satu link, atau tempel banyak link sekaligus (otomatis terdeteksi saat paste)
- Mendukung `youtube.com/watch`, `youtu.be`, `/shorts/`, `/embed/`, `/live/`, `m.youtube.com`, `music.youtube.com`, `youtube-nocookie.com`
- Banyak playlist; satu video bisa ada di beberapa playlist (library global, tanpa duplikasi metadata)
- Koleksi otomatis: **Semua video**, **Favorit**, **Belum ditonton**
- Urutan **manual** (drag & drop, naik/turun, pindah ke paling atas) dan **otomatis** (terbaru, terlama, judul A–Z/Z–A, favorit dulu, belum/sudah ditonton dulu). Urutan otomatis hanya mengubah tampilan, data asli tidak berubah
- Favorit, tandai ditonton (otomatis saat video selesai), ubah judul, pindah/salin ke playlist lain, hapus dengan **Urungkan**
- Pencarian judul/channel, “Salin semua link” / download `.txt` (berguna kalau mau memindahkan ke akun YouTube baru)

**Player advanced** (YouTube IFrame API)
- Play/pause, next/prev (prev mengulang lagu bila sudah > 3 detik), auto-next
- Shuffle (urutan asli kembali saat dimatikan), repeat off / semua / satu
- Antrean: lihat, lompat, hapus, “Putar berikutnya”, “Tambah ke antrean”
- Mini player ⇄ video besar, progress bar yang bisa diklik & ditarik (waktu tampil di kursor), volume + bisu di PC
- Potong awal/akhir lagu untuk melewati intro & outro (per video, ikut sync)
- Lanjutkan sesi terakhir saat aplikasi dibuka lagi; panel Sedang diputar (lirik berjalan, berikutnya, info lagu) di PC layar lebar
- Tag otomatis dari judul (live, cover, remix, acoustic, lyrics, …)
- Player mengambang bisa di-**minimize** (tombol ▁ di bilahnya: video dilipat, musik tetap jalan; ketuk bilah untuk menampilkan lagi) dan **digeser** ke pojok mana pun (desktop)
- Video yang tidak boleh di-embed → pesan jelas + tombol “Buka di YouTube”, otomatis lanjut ke video berikutnya
- Pintasan: `Spasi`/`K` putar-jeda · `N` berikutnya · `P` sebelumnya · `/` cari · `?` semua pintasan

**Android / HP** (PWA)
- Bisa dipasang seperti aplikasi: ikon di layar utama, terbuka tanpa bilah browser
- Tampilan khusus HP: navigasi bawah, mini player, player layar penuh, menu sebagai sheet dari bawah
- Tombol **Back** Android menutup panel yang sedang terbuka
- **Bagikan** dari aplikasi YouTube → pilih *MyTube Vault* → link langsung terisi
- Tombol **Tempel** membaca link dari clipboard
- Ubah urutan dengan menggeser pegangan ⠿

**Kenyamanan pakai** (dari review QA)
- **Pilih banyak**: menu ⋮ → *Pilih beberapa*, atau tekan lama sebuah lagu di HP. Lalu putar, masukkan antrean, tambah/pindah ke playlist, favoritkan, atau hapus sekaligus (hapus dari playlist bisa **Urungkan**).
- **Timer tidur** (15–90 menit atau *akhir lagu ini*) dan **kecepatan putar** 0.5×–2× lewat tombol ⋮ di player
- **Riwayat**: koleksi otomatis lagu yang pernah diputar (terbaru di atas, dengan jumlah putar)
- **Lanjut dari posisi terakhir** untuk video panjang (≥ 8 menit), seperti YouTube; lagu biasa selalu mulai dari awal
- Pencarian dengan **sorotan** kata yang cocok dan tombol hapus ×; daftar panjang **termuat otomatis** saat digulir
- Video baru disorot & digulir ke posisinya; duplikat playlist; naik/turunkan playlist di daftar
- Banner **offline**, pesan jelas kalau player YouTube gagal/timeout (dengan tombol *Buka di YouTube*), notifikasi kesalahan tak terduga, peringatan saat penyimpanan browser hampir penuh
- Aksesibilitas: tautan *Lewati ke daftar video*, judul iframe player, toast bisa ditutup & berhenti saat disentuh/di-hover, error diumumkan ke pembaca layar
- Pintasan: `?` daftar pintasan · `←/→` seek 5 dtk · `↑/↓` volume · `M` bisu · `S` acak · `R` ulangi · `L` ulangi lagu ini · `Y` lirik · `Ctrl+A` pilih semua

**Organisasi, berbagi & statistik**
- **Import playlist YouTube**: tempel link `youtube.com/playlist?list=…` (atau menu ⋮ → *Import playlist YouTube*) → semua video (maks. 1000) masuk lengkap dengan judul, ke playlist baru atau yang sudah ada. Dengan API key (sama dengan *Cari di YouTube*) hingga 1000 video lengkap dengan judul; tanpa API key (v41) ±200 video pertama lewat player YouTube, judulnya dimuat sesudahnya. Mix/Radio otomatis (`list=RD…`) tidak didukung.
- **Tag**: ⋮ pada lagu → *Atur tag* (atau pilih banyak → *Tag*). Tag tampil di daftar dan di sidebar sebagai filter; di kolom cari ketik `#namatag`.
- **Bagikan playlist lewat link**: ⋮ playlist → *Bagikan playlist*. Isi playlist (maks. 300 lagu) dikompres ke dalam link itu sendiri — tanpa server. Penerima membuka link → pratinjau → *Simpan* / *Simpan & putar*.
- **Statistik** (link di bawah sidebar): menit mendengarkan 14 hari, jam favorit, lagu & channel paling sering diputar, tag. Jumlah putar tersinkron; grafik menit/jam dihitung di perangkat ini.
- **Lirik** (⋮ player → *Lirik*, atau tombol `Y`): dicari otomatis di [LRCLIB](https://lrclib.net) dari judul lagu; lirik tersinkron disorot mengikuti lagu dan bisa diketuk untuk melompat. Kalau hasilnya salah, ubah kata kunci atau pilih hasil lain — pilihanmu diingat per lagu.

**Penyimpanan & backup**
- LocalStorage sebagai penyimpanan utama (local-first, jalan offline)
- **Auto-sync ke GitHub Gist** dengan debounce (default 2 detik) + jarak minimal 8 detik antar-penyimpanan
- **Offline queue**: perubahan saat offline dikirim otomatis begitu online
- **Deteksi konflik** antar-perangkat + dialog pilih versi
- **Riwayat versi** (revisi Gist): pulihkan atau download versi mana pun
- **Enkripsi opsional**: AES-GCM 256, kunci dari passphrase lewat PBKDF2-SHA256 (250.000 iterasi)
- Pilih Gist yang sudah ada, masukkan ID/URL manual, putuskan koneksi
- Export/import JSON manual, import bisa **Gabungkan** atau **Ganti**
- **Snapshot lokal** otomatis setiap data akan ditimpa (restore, import, data dari cloud)

### Efisiensi & tampilan (v11)
- **Tempel banyak link langsung**: tempel beberapa link (per baris, berspasi, atau menempel) di kolom tambah, maka semuanya langsung masuk. Notifikasinya punya tombol **Batalkan**.
- **Chip cara tambah** (Cari di YouTube, Dari library, Import playlist, Banyak link) dalam satu baris yang bisa digeser di HP
- **Filter cepat** di atas daftar: Belum ditonton, Favorit, Belum pernah diputar, < 5 menit, ≥ 10 menit, plus tag yang paling sering dipakai (lengkap dengan jumlah)
- **Pencarian beberapa kata** (urutan bebas, mis. `rick you`); setiap kata yang cocok disorot
- **Mode tampilan**: Nyaman, Ringkas (±2× lebih banyak lagu per layar), Kisi (thumbnail besar). Pilihan diingat.
- **Antrean**: geser ⠿ untuk mengubah urutan (mouse & sentuh), **Kosongkan**, "Berikutnya: …" di player bawah (desktop), dan 3 lagu berikutnya di layar *Sedang diputar* (HP). Lagu yang kamu keluarkan dari antrean tidak dimasukkan lagi otomatis.
- **Warna ikut lagu**: player, baris yang diputar, dan layar *Sedang diputar* mengambil warna dari thumbnail lagu. Bisa dimatikan lewat ⋮ player.
- **Skeleton & animasi halus**: kerangka saat memuat (judul, hasil cari YouTube, lirik), animasi saat lagu ditambah/dihapus dan saat pindah halaman; mengikuti setelan *kurangi gerakan* sistem.
- **Kartu video lebih bersih (v12)**: saat kursor di atas thumbnail muncul tombol ▶ Putar, Tambah ke antrean, dan Hapus. Garis tipis di bawah thumbnail menunjukkan sejauh mana lagu sudah diputar (abu-abu = sudah ditonton).
- **Drag & drop** baris atau kartu (mode kisi: geser ke kiri/kanan) saat urutan manual
- **Kaca buram** pada player bawah, menu, dialog, antrean, dan navigasi HP; **latar & sidebar ikut warna lagu**; font **Poppins** (di-host sendiri, ikut tersimpan offline)
- **Empty state berilustrasi** (animasi melayang) dengan tombol besar: Tambahkan lagu pertama, Jelajahi YouTube, Impor playlist dari URL
- **Toast berikon** di pojok kanan bawah (desktop), hijau untuk sukses dan merah untuk error; lagu baru meluncur masuk, lagu yang dihapus mengecil lalu hilang
- **Layar lirik ala Spotify (v14)**: tombol 🎤 di player bawah (atau `Y`) membuka lirik besar di area utama dengan latar warna lagu; baris yang sudah lewat lebih terang, baris sekarang putih. Kalau lirik tidak ada, yang tampil artwork + judul lagu. Video tetap melayang di pojok.
- **Kamar santai (v21)**: latar utama Lobby berupa ilustrasi kamar berlapis (rak buku, meja, laptop, kopi beruap, kucing tidur, tanaman yang bergoyang, lampu-lampu). Lewat tombol **Suasana**: 6 pemandangan di luar jendela (gunung & danau, kota, pantai, hutan pinus, pedesaan dengan kincir, sawah dengan gunung berasap), 6 cuaca (cerah, berawan, hujan, badai berkilat, salju, kabut) dan waktu (otomatis/pagi/siang/senja/malam) yang mengubah cahaya kamar. Suara alam otomatis ikut suasana (bisa dimatikan); ada tombol *Suasana acak*.
- **Gaya lukisan lofi (v22)**: Kamar santai digambar ulang dengan palet teal keabuan + aksen hangat, atmospheric perspective (gunung jauh memudar ke kabut), sisi lereng terang/gelap, pantulan danau, kabut yang melayang, cahaya lampu yang tumpah ke dinding dan rim light di tepi benda, serat kayu, hujan tiga lapis dengan jejak tetes di kaca, burung sesekali, grain film halus, dan parallax pemandangan yang mengikuti mouse (dimatikan bila *reduced motion*).
- **Lukisan sapuan kuas (v23)**: `js/paint.js` melukis ulang setiap suasana: underpainting buram → tiga lapis sapuan kuas (warna diambil dari gambar, arah mengikuti tepi benda) → tepi benda dirapikan kembali → bloom lembut + tekstur kanvas. Dikerjakan bertahap ±10 ms per frame sehingga terlihat "terlukis" dalam 1–3 detik tanpa membuat animasi tersendat. Tanaman, pot gantung, dan kucing dilukis sebagai sprite lalu digerakkan (bergoyang/bernapas).
- **v49 — Rak & Deck (gaya perangkat hi-fi)**: arah visual dari canvas desain "MyTube Vault — Rak & Deck". Prinsipnya: kedalaman dari benda, bukan dari cahaya.
  - *Fondasi* (akhir `css/style.css`, bagian "v49"): token `--key-*` (tombol timbul: gradien + tepi bawah 2 px, turun 2 px saat ditekan), `--plate-*` (pelat dengan tepi atas terang), `--lamp*` (lampu indikator: mint di gelap, teal tua di terang), `--rec` (lampu merah timer), `--seg-off`, `--paper*` (label tag), `--font-serif` (Fraunces miring, sudah ada di `fonts/`, kini dipakai lewat `@font-face`) dan `--font-mono` (font mono sistem, tanpa unduhan). Latar bertekstur dari `icons/grain.png` (128 px, ±12 KB) di `body::before`. Kaca buram (`backdrop-filter`) dimatikan di dock, menu, modal, panel antrean, nav bawah: berat di HP dan terasa "AI". Tema terang = perangkat audio putih (tombol putih, lampu teal tua).
  - *Deck* (`js/deck.js`): strip layar `.np-readout` (HP di layar Sedang diputar, dan di panel kanan PC) berisi `LAGU 04/24 · nama asal antrean` + status (`TIDUR 24:59` dengan lampu merah berkedip, `TIDUR · AKHIR LAGU`, kecepatan); `readoutParts()`/`clock()` murni. Nama asal antrean dari `queueSourceName()` di `app-events.js` (juga dipakai Media Session), termasuk label `local.queueLabel` untuk antrean dari kenop suasana / bongkar rak. Progres di HP = deretan lampu (`mask: repeating-linear-gradient`) dengan ujung lampu menyala. Cuplikan lirik `#np-lyr` di bawah tombol: baris aktif dari `lyrics.peek()`, ketuk untuk lompat, geser ke atas untuk lirik penuh; tidak tampil bila tidak ada lirik. Mini player: thumbnail bundar berputar (`.dock-disc`) dengan cincin progres `conic-gradient` dari variabel `--ring` di `#dock`.
  - *Rak*: judul playlist/tag dengan kata terakhir serif miring (`ui.serifTitle()`, hanya nama milik pengguna supaya terjemahan koleksi otomatis tidak terpotong), eyebrow & jumlah lagu dalam huruf mono, chip filter cepat jadi label kertas (aktif = kertas krem), baris yang sedang diputar menampilkan piringan yang mengintip di belakang thumbnail.
  - *Kenop* (`js/knob.js`): kenop putar umum (seret melingkar, roda mouse, panah/PageUp/Home/End, `role="slider"`, getar kecil per klik di Android). `knobAngle()`/`valueFromAngle()` murni (sapuan 270°, celah bawah ditempel ke ujung terdekat).
  - *Timer tidur*: menu ⋮ player → *Timer tidur…* membuka kenop 0–120 menit per 5 (`js/knobs-ui.js` → `sleepKnobDialog`), plus *Akhir lagu ini*. Submenu preset lama (`sleepItems`) dihapus; Lobby tetap punya panel timernya sendiri.
  - *Kenop suasana* (`js/mood.js` murni + `moodKnobDialog`): 5 posisi Tenang–Santai–Biasa–Naik–Gas. Tag dipetakan ke posisi lewat kata kunci (galau/tidur/lofi → Tenang, santai/akustik/jazz → Santai, semangat/pop/dance → Naik, gym/hype/rock → Gas) atau diatur sendiri (`store.ui.moodMap`, lokal per perangkat). Skor = kecocokan suasana ×2 + skor `recommend()` (favorit, sering, lama tidak diputar, acak harian). Pintu masuk: tombol kenop di kepala daftar, menu player, palet perintah. Posisi terakhir di `store.ui.moodLevel`.
  - *Bongkar rak* (`js/crate.js`): kartu sampul satu per satu, urut paling lama "diam" (sejak terakhir diputar atau ditambahkan) dengan acak harian; yang diputar < 7 hari dan video terhapus tidak ikut. Geser kanan / Antrean = `player.addToQueue`, geser kiri / Lewati, ▶ = putar sekarang; tanpa lagu yang diputar, pilihan dikumpulkan lalu *Putar sekarang*. Keyboard ← →.
  - Dibersihkan: `js/bookmarklet.js` dan `js/videotap.js` (fiturnya sudah dihapus di v42/v43, filenya tertinggal).
- **v48 — logo dalam 6 gaya**: `js/logo.js` (`LOGO_STYLES`, `logoFor(pref, dark, season)`, `applyLogo()`) dan `icons/logo-{malam,siang,merah,giok,ungu,polos}.svg` (bentuk sama, warna beda; Siang = latar gading-mint dengan tepi, emas & tombol lebih gelap supaya kontras di tema terang). Pilihan di Setelan → Umum (`store.ui.logoStyle`, default `auto`). Otomatis: Malam di tema gelap, Siang di tema terang (termasuk tema sistem, didengar lewat `matchMedia`), dan saat musim yang juga menghias Lobby (`seasons.js`, dimuat di latar): Imlek & Agustusan → Merah, Lebaran & Natal → Giok, Tahun Baru → Ungu. Yang berganti: logo bar atas (`#brand-mark`) dan favicon (`#favicon`); ikon layar utama tetap dari manifest (Malam). `icons/logo.svg` diganti `logo-malam.svg`.
- **v47 — logo baru (simpul liontin)**: hasil eksplorasi di canvas desain "MyTube Vault — Logo baru" (konsep I2 + perubahan Vinz: bagian tengah simpul transparan sehingga cahaya ungu terlihat, segitiga putar bersudut tajam). Sumber utama `icons/logo.svg` (512×512) dipakai untuk favicon dan logo di bar atas (`<img class="brand-mark">`, glyph `logo` di `js/icons.js` dihapus). PNG dibuat dari SVG yang sama: `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` (180 px, tanpa sudut transparan), `maskable-512.png` (latar penuh, isi diperkecil 72% ke zona aman Android). `icon-512.png` dan `maskable-512.png` dikeluarkan dari SHELL service worker (hanya dipakai browser saat pemasangan).
- **v46 — palet warna baru (navy · slate · teal · mint)**: variabel tema di `css/style.css` diganti. Gelap: `--bg #131b2b`, panel `#1a2739/#1f2e42/#26394f`, teks `#e6f2ee`, abu-abu `#9db2bd`, aksen `#7db4c5` (teal #5b91a3 yang dicerahkan supaya teks aksen kontras ≥7:1). Terang: latar `#f1f7f5`, panel mint `#e6f1ed/#d6e9e2`, teks `#131b2b`, aksen `#3a6b7e` (teal yang digelapkan supaya teks putih di tombol ≥5,8:1). Variabel baru `--on-accent` untuk teks di atas warna aksen (navy di tema gelap, putih di tema terang); `.btn-primary` kini memakai `--accent` langsung. Hati favorit ikut aksen; merah (`--err`) tinggal untuk error & hapus. `js/tint.js`: aksen tetap teal palet, warna lagu hanya mewarnai latar (dicampur 55% dengan slate). Ikon aplikasi (PNG & favicon) jadi slate dengan simbol mint; `theme-color` & manifest navy.
- **v45 — tampilan lebih tenang (hasil design critique) + perbaikan setelah update Unslop**:
  - **Satu merah per layar**: `.add-top` (Tambah di bar atas) jadi tombol biasa dengan ikon plus merah; tag di baris lagu (`.tag`, `.tag-user`) tanpa latar dan tanpa warna aksen, sama dengan lencana lain (`.pill`, `.dock-badge`).
  - **Sisa update Unslop dirapikan**: huruf kapital sudah dihapus di v44-Unslop, tapi jarak antarhuruf masih tertinggal di `.nav-title`, `.vh-text .eyebrow`, dan `.lb-place` — kini dihapus.
  - **Ajakan backup** (`ui.renderBanner`): teks lebih pendek, satu baris di PC, tanpa ikon di HP, dan hanya tampil di 3 kunjungan pertama (`store.ui.bannerShown`); setelah itu cukup pil "Lokal saja". Banner offline dihapus karena v44 sudah punya pil Offline + toast; error sinkron saat offline tidak ditampilkan sebagai banner.
  - **Chip filter**: chip tag hanya untuk tag yang aktif; semua tag lain lewat satu chip "Tag" (menu). "Belum ditonton" dan "Belum pernah diputar" diberi keterangan (`title`).
  - **Pegangan geser**: PC muncul saat baris disorot/fokus; HP disembunyikan kecuali mode **Atur urutan** (tombol urutan → Atur urutan (seret), `setArranging()`, kelas `body.arranging`, keluar otomatis saat pindah tampilan).
  - **Label**: ikon di bawah sidebar diberi nama (Backup, Statistik, Wrapped, Baru; versi Inggris lewat `data-en` karena labelnya lebih pendek dari kata di kamus); tombol Sync di sana dihapus karena sama dengan pil sinkron. Lobby punya label teks di layar ≥1280 px. Petunjuk palet menampilkan ⌘K di Mac. Teks contoh kolom cari di HP: "Cari atau tempel link".
  - **HP**: bar navigasi bawah lebih pekat supaya isi daftar tidak tembus.
  - **Konsistensi aksen**: tautan di panel Sedang diputar ikut warna lagu (`--np-accent`).
  - **Mix untukmu**: tautan "Putar mix" dihapus (sama dengan tombol Putar).
  - **Perbaikan**: terjemahan Inggris tab Cloud Sync (kalimat tidak lagi terpotong per tag, tombol Hubungkan/Connect, tautan token); penerjemah kini juga menerjemahkan `placeholder` di `<textarea>`; pesan token ditolak (401) menjelaskan langkah berikutnya; toast naik di atas kartu Lanjutkan (`--resume-space`).
- **v44 — sinkron yang menggabungkan, Wrapped, karaoke, antrean bareng teman, IndexedDB, dan main.js dipecah**:
  - **Sinkron menggabungkan** (`js/merge.js`): saat perangkat lain mengubah Gist sementara perangkat ini juga punya perubahan, `mergeData(local, remote, base)` menggabungkan tiga arah memakai salinan sinkron terakhir (`sync-base` di IndexedDB) sebagai patokan. Lagu & playlist: `updatedAt` terbaru menang, jumlah putar = terbesar; isi playlist digabung per `itemId` (tambahan dua sisi masuk, hapusan dua sisi berlaku, diubah setelah dihapus = tetap ada). Tanpa patokan tidak ada yang dianggap dihapus. Snapshot dibuat sebelum menggabung; dialog pilih versi hanya cadangan bila gagal.
  - **IndexedDB** (`js/kv.js`): state, snapshot, log putar, patokan sinkron, dan salinan otomatis kini di IndexedDB (`mytube_vault` → `kv`); localStorage tetap salinan cadangan. Saat dibuka, yang lebih baru (savedAt / data.updatedAt) dipakai, jadi tab versi lama yang masih terbuka tidak kehilangan perubahan. Antar tab disamakan lewat BroadcastChannel. Batas log putar naik ke 25.000.
  - **Wrapped & Setahun lalu** (`js/wrapped.js`): rekap tahunan dari log putar perangkat ini (waktu dengar, lagu pertama, lagu/artis teratas, bulan & jam favorit, hari beruntun, tag) + simpan “Top tahun” jadi playlist. Kartu “Setahun lalu” (atau “Sebulan lalu”) di Mix & Riwayat.
  - **Cara baca lirik** (`js/romanize.js`, `js/pinyin-data.js`): Hangul → Revised Romanization (dengan liaison), kana → Hepburn, Mandarin → pinyin bernada (kamus dimuat saat dibutuhkan, dibangun dari data pinyin-pro, MIT — lihat `vendor/LICENSE-pinyin-pro.txt`). Lagu Jepang: kanji tidak dipaksa jadi pinyin. **Mode karaoke**: lirik layar penuh, baris sekarang terisi mengikuti waktu.
  - **Antrean bareng teman** (`js/together.js`): link berbagi jenis antrean (`k:'q'`, nama pengirim) — penerima memilih Putar berikutnya / Ke akhir antrean / Simpan saja; lagunya juga masuk playlist “Dari teman”. Undangan `#kirim` membuka dialog kirim untuk teman. Tanpa server.
  - **Import Spotify** (`js/spotify.js`): CSV Exportify atau baris “Artis - Judul”; dicocokkan ke YouTube dengan API key (maks. 60 lagu sekali jalan), tanpa key ada link Cari di YouTube per lagu.
  - **Mini player mengambang** (`js/minipip.js`, Document Picture-in-Picture, Chrome/Edge PC), **riwayat di panel antrean**, **acak rapi** (`smartShuffle`: artis tidak berurutan, lagu yang baru diputar di belakang).
  - **Backup otomatis** (`js/autobackup.js`): salinan mingguan di IndexedDB (4 terakhir, bisa dipulihkan/diunduh di Setelan → Backup) + pengingat unduh file backup (7 hari, 30 hari bila Gist aktif; tunda 3 hari).
  - **Offline lebih jelas**: tanda Offline di atas, pesan khusus saat mencoba memutar, thumbnail (maks. 600) & lirik disimpan service worker (`mytube-vault-media-1`).
  - **Aksesibilitas**: target sentuh ≥38–40 px di layar sentuh, `:focus-visible` jelas, tautan Lompat ke konten, kontras tombol utama ≥4,5:1, dialog diberi `aria-labelledby`, `prefers-reduced-motion`, bilah player bawah bisa dibuka lewat keyboard.
  - **main.js dipecah** (±2.440 → 128 baris): `js/app-state.js` (objek bersama: player, state lokal, dialog yang dimuat belakangan), `js/app-library.js` (render, urutan, tambah lagu, urungkan), `js/app-actions.js` (menu lagu/playlist/player, pilih banyak, tag, bagikan, Wrapped, Spotify), `js/app-input.js` (klik & shortcut, panel, form tambah, kolom serbaguna), `js/app-events.js` (event store/player/sync, latar belakang HP, mini player, Lobby, sesi). Tiap modul mengekspor fungsi + satu `setupX()` yang dipanggil berurutan oleh `main.js`, jadi urutan pemasangan event sama seperti sebelumnya.
- **v43 — layar mati / pindah aplikasi di HP tidak lagi membuat player kacau**: sejak Januari 2026 YouTube sengaja menghentikan pemutaran di latar belakang di browser HP (non-Premium), jadi musik pasti berhenti. Masalahnya, aplikasi tidak tahu: tombol tetap “Jeda”, notifikasi media v41 menampilkan tombol Putar yang tidak berfungsi, waktu dengar terus dihitung, dan error yang muncul di latar belakang membuat antrean melompat lagu demi lagu tiap 2,5 detik. Sekarang `player.systemPaused` menandai jeda yang tidak diminta saat halaman tersembunyi (PAUSED tanpa `pauseIntentAt` ±1,5 dtk, lagu berikutnya tertahan autoplay, atau error selain 100/101/150 → `bgRetry`, tidak melompat). Pengawas di main.js (tiap 2 dtk saat tersembunyi) menandai status “playing” yang waktunya tidak bergerak ±4 dtk (`markStalled`). Saat halaman terlihat lagi, `resumeAfterBackground()` melanjutkan (atau memuat ulang lagu yang sama bila tadi error); Setelan → Umum → *Lanjutkan otomatis saat kembali ke aplikasi* (bawaan aktif; kalau mati, muncul toast Lanjutkan). Notifikasi media disembunyikan selama lagu dihentikan sistem di latar belakang.
- **v42 — perbaikan: tombol video YouTube bisa diklik lagi**: lapisan “ketuk video” v41 (`js/videotap.js`, ketuk sekali putar/jeda, ketuk dua kali ±10 dtk) menutupi hampir seluruh video, sehingga tombol bawaan YouTube (pengaturan/kualitas, CC, suara, layar penuh, More videos) tidak bisa diklik; tata letak player YouTube yang baru menaruh tombol di atas dan di tengah video, bukan hanya di bawah. Lapisannya dihapus seluruhnya. Untuk lompat waktu: di PC ← / → (5 detik); di HP, player YouTube biasanya punya ketuk dua kali di sisi video sendiri (belum dipastikan di perangkat Vinz).
- **v41 — tombol & fungsi lebih ringkas** (`js/titles.js`, `js/dupes.js`, `js/dupes-ui.js`, `js/addpreview.js`, `js/ytlist.js`, `js/swipe.js`, `js/navdrag.js`, `js/mediasession.js`; lapisan ketuk video v41 dihapus di v42):
  - **Menu ⋮ lagu dirampingkan**: empat tombol besar di atas (Berikutnya, Antrean, Playlist, Favorit), lalu Atur tag, Pindahkan ke playlist, Pindah ke nomor (dengan tombol cepat paling atas/bawah), dan *Lainnya* (pilih beberapa, tandai ditonton, ubah judul, cari lagu yang sama, buka di YouTube, salin link). Dari 17 entri menjadi 4 tombol + 5 baris. `openMenu` mendukung `tiles`, `sub` (submenu), `hint` (nilai di kanan), `note`, dan `keep` (menu tetap terbuka).
  - **Bilah pemutar konsisten**: menu ⋮ player sama di PC & HP dan hanya berisi soal lagu yang diputar: Kecepatan ▸, Timer tidur ▸, *Berhenti setelah lagu ini* (centang), potong awal/akhir, versi audio, buka di YouTube, putar antrean di aplikasi YouTube, Setelan pemutar. Lirik & tambah ke playlist tidak diulang (sudah ada tombolnya). *Transisi halus* dan *Warna ikut lagu* pindah ke Setelan → Umum → Player. Tombol ⋮ kini paling kanan dengan titik merah bila kecepatan ≠ 1× atau timer tidur aktif. Di HP, mini player hanya Putar & Berikutnya (tombol video dipindah ke menu: *Video kecil saat diperkecil*); kepala layar Sedang diputar: Lirik, Antrean, ⋮.
  - **Urungkan di mana-mana**: `store.checkpoint()` / `restoreCheckpoint()` menyalin library & playlist sebelum perubahan besar; judul yang dimuat sementara itu tidak hilang. Hapus dari library, hapus/kosongkan playlist, hapus riwayat, lepas tag dari semua video, pindah ke playlist lain, aksi mode pilih, gabung lagu ganda, dan kosongkan antrean langsung jalan tanpa dialog konfirmasi, dengan tombol Urungkan di notifikasi atau **Ctrl+Z** (±1 menit).
  - **Mode pilih**: Ctrl/⌘+klik memilih/melepas satu lagu, Shift+klik memilih rentang (langsung masuk mode pilih). Bar pilihan punya tombol *Ditonton*.
  - **Geser di HP** (`js/swipe.js`): geser lagu ke kanan = Putar berikutnya, ke kiri = Tambah ke playlist. Hanya sentuhan; menggulir tetap normal (`touch-action: pan-y`), klik sesudah menggeser ditelan.
  - **Urutan playlist bisa ditarik** di daftar samping (`js/navdrag.js`; mouse langsung, sentuh: tekan lama ±0,35 dtk). Menu playlist: *Posisi di daftar playlist ▸* (paling atas, naik/turun satu, paling bawah). `store.movePlaylistTo()` / `setPlaylistOrder()`.
  - **Lagu ganda** (`js/dupes.js`): `songKey()` = artis (dari “Artis - Judul” atau channel tanpa “- Topic”/VEVO) + judul bersih tanpa “feat.”; versi live/remix/cover/dll. tetap berbeda. Lagu baru yang sama dengan yang sudah ada → notifikasi *Periksa*. Dialog *Cari lagu ganda* (menu library/playlist, palet, ⋮ → Lainnya) memilih video yang disimpan; `store.mergeVideos()` mengganti item di semua playlist (posisi tetap), menggabung favorit/tag/jumlah putar, lalu menghapus sisanya. Bisa diurungkan.
  - **Judul bersih** (`js/titles.js`): “(Official Video)”, “[HD]”, “| Official Audio”, “Official MV”, 【MV】 dll. disembunyikan di daftar, player, antrean, panel, Lobby, notifikasi media. Judul asli tetap tersimpan (pencarian, tag otomatis, lirik, export) dan tampil sebagai tooltip. Setelan → Umum → *Bersihkan judul lagu*.
  - **Tempel banyak link** (`js/addpreview.js`): pratinjau sebelum disimpan, tiap link ditandai baru / sudah di library / sudah di playlist ini / dobel / tidak valid; opsi *Lewati lagu yang sudah ada di library*; link playlist di dalamnya dapat tombol Import. Saat menambah satu lagu yang sudah ada di playlist lain, notifikasinya menyebutkan itu.
  - **Import playlist YouTube tanpa API key** (`js/ytlist.js`): player YouTube tersembunyi memuat playlist lalu `getPlaylist()` membaca ID videonya (±200 pertama, batas player). Judul playlist lewat oEmbed, judul lagu dimuat sesudahnya. Dengan API key tetap lewat Data API (hingga 1000, judul langsung).
  - **Filter gabungan**: chip filter bisa aktif beberapa sekaligus (semua harus cocok; < 5 menit dan ≥ 10 menit saling menggantikan). Angka di chip = jumlah lagu kalau chip itu ikut dinyalakan; chip *Tag lain* membuka semua tag hasil sekarang. `quickFilter(entries, ids)` menerima array, `toggleFilter()`.
  - **Kontrol di notifikasi & layar kunci** (`js/mediasession.js`): Media Session (judul bersih, channel, nama playlist, sampul, sebelumnya/berikutnya, ±10 dtk, geser posisi). Supaya tombolnya mengikuti antrean MyTube Vault (bukan player YouTube di iframe), halaman ikut memutar WAV sunyi 6 detik berulang selama lagu berjalan; tidak dipakai di iPhone/iPad. Setelan → Umum → *Kontrol di notifikasi & layar kunci*.
  - **Status sinkron**: ikon awan punya titik warna (hijau tersimpan, kuning menunggu/offline, merah gagal); klik → status lengkap, waktu sinkron terakhir, *Sinkron sekarang*, riwayat versi, setelan.
  - **Mode hemat** (Setelan → Umum, `body.lite`): tanpa animasi/transisi/blur/bayangan berat, thumbnail daftar 120×90 (`default.jpg`), Lobby 20 fps dan tidak dilukis di latar.
  - Penerjemah: daftar “a · b · c” kini diterjemahkan per bagian bila semua bagian punya terjemahan (pola `{0}` tidak lagi menelan beberapa bagian).
- **v40 — Setelan & daftar lagu lebih ringan** (`css/style.css`, `js/metadata.js`, `js/main.js`):
  - **Tanpa blur di dialog besar**: latar dialog (Setelan, palet perintah, dll.) kini gelap transparan biasa dan panel dialog tidak tembus pandang. Efek kaca buram selebar layar sebelumnya dihitung ulang setiap kali ada yang bergerak di belakangnya (video, bilah progres, lirik, ekualiser), sehingga Setelan patah-patah. Animasi hiasan di belakang dialog berhenti selama dialog terbuka (`body:has(dialog[open])`).
  - **Kilau thumbnail berhenti setelah gambar tampil**: animasi `sk` di `.thumb` dulu berjalan terus di setiap baris; kini `installThumbFallback` menambah `.thumb.ready` saat gambar selesai dimuat.
  - **Setelan & palet perintah disiapkan saat senggang** (±2,5 dtk setelah aplikasi dibuka, `later().warm()`), jadi pembukaan pertama tidak menunggu unduhan modul.
  - **Tombol bookmark “Tambah ke Vault” dihapus** (kurang berguna menurut Vinz): `js/bookmarklet.js`, parameter `?quick=1`, kartu di Setelan, perintah palet. Kartu Setelan → Umum kini hanya *Tag otomatis*.
- **v39 — lanjutkan sesi, panel Sedang diputar, dekorasi musiman, lebih ringan** (tombol bookmark di versi ini sudah dihapus di v40):
  - **Lanjutkan sesi terakhir** (`js/session.js`): antrean (urutan acak, lagu yang ditambah manual), lagu, posisi, dan sumber antrean disimpan di perangkat ini (`mytube_vault_session_v1`, tidak ikut sync) saat lagu/antrean berganti, tiap ±10 detik, dan saat tab ditutup/disembunyikan. Saat dibuka lagi muncul kartu *Lanjutkan* di bawah (atau tekan Spasi / palet perintah); tidak memutar sendiri. Lagu yang sudah dihapus dibuang dari antrean; kalau lagu terakhirnya sendiri hilang, lanjut dari lagu berikutnya. Sesi kedaluwarsa setelah 14 hari, dihapus saat player ditutup atau kartu ditutup. `player.restore()` memulihkan antrean.
  - **Panel Sedang diputar** (`js/nowpanel.js`, PC ≥ 1280 px): kolom ketiga di grid `.app` berisi artwork (video melayang ditempatkan tepat di kotak artwork lewat CSS, tanpa memindah iframe), judul + favorit + tambah ke playlist, lirik berjalan (jendela 7 baris, klik untuk melompat; data dari `lyricsPanel.peek()`), lima lagu berikutnya, dan info lagu (jumlah putar, kapan ditambahkan, ada di playlist mana, potongan, tag). Tombol di player / tombol `I`, pilihan disimpan di `store.ui.npSide`.
  - **Tag otomatis dari judul** (`js/autotag.js`): live, cover, remix, acoustic, lyrics, instrumental, karaoke, slowed, sped up, lofi. Kata kunci dicari di keterangan judul saja (dalam kurung atau setelah “ - ” / “ | ”) supaya judul seperti “Live While We're Young” tidak tertangkap. Diterapkan saat judul lagu baru dimuat (`store.ui.autoTag`, bisa dimatikan); “Terapkan ke semua lagu” dengan Urungkan (`store.setTagsMany`).
  - **Dekorasi musiman di Lobby** (`js/seasons.js`): Natal (1–26 Des), kembang api Tahun Baru (27 Des–2 Jan), lampion Imlek (H-5 s.d. Cap Go Meh), ketupat & bulan sabit Lebaran (H-3 s.d. H+7), bendera merah putih (Agustus); tabel tanggal Imlek & Idulfitri sampai 2033. Bagian diam dilukis sekali ke kanvas kecil; kembang api berupa partikel di balik kaca jendela. Sapaan Lobby berganti di hari H. Setelan Lobby → *Dekorasi musiman*.
  - **Ekualiser**: baris lagu yang diputar memakai batang ekualiser bergerak (diam saat jeda, menghormati *reduced motion*); di HP tampil sebagai lencana di thumbnail.
  - **Lebih ringan**: Lobby (kamar, kafe, pengunjung, pelukis, cuaca, suara alam) dimuat lewat `import()` saat Lobby pertama dibuka / tombolnya disorot / aplikasi senggang (`js/lobby-host.js`); Setelan, palet perintah, dan cek kesehatan juga dimuat saat dipakai; kamus Inggris (`i18n-en.js`) hanya dimuat untuk pengguna bahasa Inggris. JS yang dimuat saat aplikasi dibuka: 40 file / ±762 KB (v38) → 32 file / ±376 KB (v39, sudah termasuk modul fitur baru); daftar lagu tampil ±0,1 detik lebih cepat di profil HP (CPU 4× lebih lambat). `main.js` dipecah: `js/playerbar.js` (bilah progres, volume, transisi halus, potong), `js/panels.js` (video melayang, toast, tarik antrean), `js/lobby-host.js`.
- **v38 — player lebih enak dipakai & sampul playlist** (`js/seekbar.js`, `js/trim.js`, `js/player.js`, `js/ui.js`, `js/main.js`):
  - **Bilah progres bisa ditarik** (`js/seekbar.js`): klik atau tarik dengan mouse/jari, waktu tampil di gelembung di atas kursor, knob muncul saat hover. Lompatan baru dikirim ke YouTube saat dilepas. Di HP, layar *Sedang diputar* punya knob tetap, waktu berjalan di kiri dan durasi di kanan. Posisi digambar lewat variabel CSS `--p`.
  - **Volume di player (PC)**: tombol bisu + slider (roda mouse ±5, `↑`/`↓` ±10, `M` bisu). Volume pilihan disimpan di `store.ui.volume` dan diterapkan lagi saat lagu pertama diputar; transisi halus & timer tidur tidak mengubah nilai tersimpan. Slider disembunyikan di layar < 1180 px, seluruh kontrol di HP (pakai tombol volume perangkat).
  - **Potong awal/akhir lagu** (`js/trim.js`): menu ⋮ di player → *Potong awal/akhir lagu…*. Dialog punya pemutar kecil (geser, −5/+5 detik, putar/jeda) lalu *Mulai dari sini* / *Akhiri di sini*, atau ketik waktu (`0:45`, `1:02:03`). Disimpan per video sebagai `trim: [mulai, akhir]` detik (hanya ada bila dipotong; ikut sync, ekspor & gabung data), berlaku di semua playlist. Player memulai lewat `startSeconds`, dan `player.checkTrim()` (tiap 250 ms) mengakhiri lagu di titik akhir: lanjut ke lagu berikutnya, mengulang di dalam rentang saat *ulang satu*, atau menjeda di lagu terakhir. *Sebelumnya* dan *Dari awal* kembali ke titik mulai; transisi halus mengikuti titik potong; selama dialog terbuka pemotongan dijeda supaya bisa mencari titik baru. Bagian yang dipotong diarsir di bilah progres dan baris lagu diberi tanda ✂ dengan rentangnya.
  - **Sampul playlist**: mosaik 2×2 dari empat lagu pertama (satu gambar bila kurang dari empat) di kepala halaman playlist & tag, ubin ikon bergradasi untuk koleksi otomatis, dan sampul kecil di daftar playlist sidebar. Sampul di kepala halaman hanya digambar ulang bila isinya berubah.
  - **"Apa yang baru" lebih ringkas**: catatan versi sekarang tampil penuh, versi lama dilipat di *Pembaruan sebelumnya*. Grafik Statistik yang belum punya data menampilkan keterangan, bukan grafik kosong.
- **v37 — kafe yang lebih hidup & rapi** (`js/cafe.js`, `js/visitors.js`, `js/room.js`, `js/ambient.js`, `js/lobby.js`):
  - **Bangku bar**: dinaikkan (`STOOL_SEAT` 650→622, cincin pijakan `STOOL_RING`) supaya dudukan ±0,45 tinggi orang dan meja bar ±1/5 tinggi orang di atas dudukan — sebelumnya meja bar setinggi bahu sehingga pengunjung tampak berdiri kaku. Pose dari belakang: siku bertumpu di meja bar, ujung baju dipotong di dudukan, titik berdiri sebelum duduk tepat di depan kaki bangku.
  - **Pesanan di meja bar**: cangkir berasap di kanan & piring roti di kiri badan (`BAR_Y` diekspor); saat minum/makan barangnya terangkat dari meja dan tampak menyembul di sisi kepala.
  - **Lonceng pintu**: berbunyi saat ada yang masuk (3 pukulan) dan keluar (2 pukulan lebih pelan), paling sering tiap 2,5 detik; lonceng kuningan di kusen pintu ikut bergoyang dan pintu sedikit terang. Disintesis (tanpa file audio) dan tetap berbunyi walau suara alam belum dinyalakan; bisa dimatikan di Setelan Lobby → *Bunyi kafe* (`cafeSfx`).
  - **Tertutup meja kita**: semua orang dipotong di tepi meja kita (y 806) dan jalur jalan (`LANE`) dipindah ke 822, jadi telapak kaki pejalan tertutup meja.
  - **Tanaman dekat pintu**: kotak sprite diperlebar (daun tidak lagi terpotong lurus), tanaman digeser sedikit ke kiri dan daun kanan dibuat lebih tegak supaya tidak keluar layar.
  - **Meja kita terlihat di layar lebar**: di Kafe, potongan layar lebar lebih banyak mengambil plafon (`tf.oy` 80% di atas); cangkir & piring dinaikkan sedikit; cahaya hangat di atas meja saat malam. Lukisan dibuat ulang otomatis (`PAINT_V` p8).
- **v36 — mengatur urutan playlist** (`js/rowdrag.js`, `js/main.js`, `js/store.js`):
  - **Tarik**: baris terangkat mengikuti kursor/jari, baris lain bergeser halus memberi ruang, halaman bergulir otomatis di dekat tepi atas/bawah (makin dekat makin cepat, di atas player & bar pilihan), Esc membatalkan. Mouse: tarik dari mana saja di baris (bukan tombol) atau dari pegangan; HP: dari pegangan ⋮⋮ (gulir biasa tetap jalan). Menggantikan seret-lepas bawaan browser.
  - **Nomor urut bisa diklik**: ketik nomor baru langsung di baris (Enter) — cara tercepat memindah satu lagu jauh ke atas. Menu ⋮ juga punya *Pindah ke nomor…* (dengan tombol cepat Paling atas/Paling bawah) dan *Pindah ke paling bawah*.
  - **Banyak lagu sekaligus**: di mode pilih, menarik salah satu lagu terpilih memindahkan semuanya (tanda jumlah di baris yang ditarik). Tombol **Urutan** di bar pilihan: ke paling atas, ke nomor…, ke paling bawah, kumpulkan di nomor lagu pertama (kalau terpencar), naik/turun satu. Keyboard: Alt+↑/↓ (satu langkah), Alt+Shift+↑/↓ (paling atas/bawah). Lagu terpilih tetap dipilih setelah dipindah, jadi bisa disetel lagi.
  - Urutan di antara lagu yang dipindah tetap; semua pemindahan bisa **Urungkan** dari notifikasi (`store.moveItems` mengembalikan urutan lama, `store.setOrder` memulihkannya; `store.nudgeItems` untuk naik/turun satu). Hanya aktif di playlist dengan *Urutan manual* dan tanpa pencarian/filter.
  - Perbaikan: teks "9 dipilih" dan tombol "Urungkan" kini ikut diterjemahkan ke bahasa Inggris; tombol di bar pilihan HP lebih ringkas supaya 8 aksi muat.
- **v35 — barista berekspresi & proporsi yang sepadan** (`js/visitors.js`, `js/cafe.js`):
  - **Barista** kini tokoh wayang yang sama dengan pengunjung (celemek, ikat kepala), digambar di balik konter dan dipotong tepat di permukaannya; tablet kasir tetap di depannya. **Ekspresi** digambar langsung di wajah: mata berkedip & melirik, alis naik (ramah) atau turun (serius), mulut tersenyum, bicara, atau bersenandung, mata tersenyum (^ ^) saat menyajikan sambil sedikit membungkuk.
  - **Alur pesanan**: pengunjung memesan → barista menyapa & mengobrol (mengangguk saat mendengarkan) → membuat kopi di mesin (siku bergantian bekerja, uap) → membawanya ke konter & menaruhnya → pengunjung yang menunggu mengambilnya. Saat sepi barista mengelap konter atau melihat-lihat. Barista dilukis lebih dulu dan diganti hanya setelah versi cahaya barunya siap.
  - **Proporsi**: orang diperbesar 16% (`PERSON_K`) supaya sepadan dengan konter, bangku bar & pintu; konter depan diturunkan ke tinggi pinggang (`COUNTER_Y` 536) dan konter belakang + mesin espresso ikut turun. Lukisan lama di perangkat otomatis dibuat ulang (`PAINT_V` p7).
  - **Duduk di bangku bar**: pinggul turun ke dudukan, paha maju (tertutup dudukan), satu kaki bertumpu di cincin pijakan dan yang lain menjuntai; dudukan, kaki depan & cincin bangku digambar di depan kaki orang, badan sedikit membungkuk.
  - **Lebih halus**: langkah terakhir mengendap pelan ke posisi berdiri, berbalik tampak memutar badan, duduk/berdiri lebih pelan (1,4/1,2 detik). Di PC semua orang digambar tiap frame; di HP yang diam memakai kanvas kecil (barista ±12×/detik).
- **v34 — gerak pengunjung yang lebih alami** (`js/visitors.js`):
  - **Berjalan tanpa meluncur**: tiap kaki punya fase menapak (telapak diam di lantai, badan melewatinya) dan fase mengayun (telapak terangkat, lutut menekuk); posisi kaki dihitung dengan *inverse kinematics*, dan fase langkah maju sesuai jarak yang ditempuh (`stepPhase`), jadi kaki tidak lagi "meluncur". Pinggul naik-turun seperti pendulum terbalik, badan condong sedikit ke depan, lengan berayun berlawanan dengan kaki. Tampak depan/belakang: pinggul bergoyang ke kaki yang menapak.
  - **Minum & makan bertahap**: cangkir kini diletakkan di meja. Gerakan dibagi menjadi meraih → menggenggam → mengangkat dengan lintasan melengkung (naik dulu, lalu mendekat ke wajah) → minum (cangkir miring, kepala sedikit mendongak) → menurunkan → melepas. ±45% pengunjung memesan roti (croissant, melon pan, sando) yang dibawa dengan nampan, ditaruh di piring, lalu dimakan gigitan demi gigitan (kepala mengangguk saat menggigit, roti mengecil). Badan condong saat meraih piring yang agak jauh. Dari belakang (bangku bar) yang terlihat hanya siku yang terangkat sedikit & kepala yang mendongak.
  - **Perbaikan**: kepala tidak lagi terlepas dari badan saat duduk/berdiri (bahu, leher & lengan kini mengikuti badan yang condong); betis dekat yang salah arah saat duduk; lengan ber-*akimbo* di bangku bar; gerakan menunjuk menu lebih wajar; payung tertutup tergantung di tangan.
  - **Bayangan & cahaya**: bayangan kontak lembut (gradien) di lantai — di bawah kedua kaki saat berjalan, di bawah kursi & kaki saat duduk — menggantikan elips padat yang melayang. Gradasi kain dibuat membulat + cahaya dari atas (tidak berbalik saat tokoh menghadap kiri), dan garis cahaya tepi ditipiskan supaya tidak tampak seperti lingkaran putih.
  - Orang yang sedang minum/makan digambar tiap frame (mulus); yang diam diperbarui 10×/detik. HP (CPU 4×) tetap ±29 fps.
- **v33 — pengunjung yang dilukis & bergerak lebih nyata** (`js/visitors.js`):
  - **Wayang kertas yang dilukis**: setiap tokoh terdiri dari potongan tubuh (badan & kepala tampak depan/belakang/samping, lengan atas, lengan bawah + tangan, paha, betis + sepatu) yang digambar dengan bentuk alami — bahu melengkung, lipatan baju, kerah/mantel, rambut bertekstur (pendek, panjang, sanggul, bob), wajah lembut — lalu dilukis ulang oleh `paint.js` seperti latar. Ada cahaya tepi dari jendela (siang) atau lampu (malam); anggota tubuh sisi jauh sedikit lebih gelap. 7 tokoh (HP 5) dibuat sekali per suasana dan dilukis bertahap di sela animasi, lalu dipakai bergantian.
  - **Gerak**: sendi pinggul/lutut/bahu/siku; langkah dengan lutut menekuk saat kaki diayun, siku menekuk, badan sedikit condong; mulai & berhenti perlahan; berbalik kiri↔kanan lewat posisi menghadap depan; duduk/berdiri dengan kaki tetap menapak (pinggul turun & mundur, badan condong) dan naik ke bangku bar; berat badan berpindah saat berdiri; menunjuk papan menu saat memesan; tangan meraih cangkir di meja & mengangkatnya ke mulut lewat *inverse kinematics* dua tulang (`ik`), kepala sedikit mendongak.
  - Meja bundar & kursinya diperbesar supaya sepadan dengan orang yang duduk. Orang yang diam digambar ke kanvas kecil yang diperbarui berkala (`drawPersonFast`), jadi HP tetap ±28 fps.
- **v32 — pengunjung kafe** (`js/visitors.js`): siluet lembut berwarna kalem yang mengikuti cahaya ruangan (diterangi/digelapkan seperti lukisannya). Siklus tiap pengunjung: masuk lewat pintu bertirai noren (lonceng kalau suara alam menyala) → antre → memesan di konter (membelakangi kita) → menunggu & mengambil minuman → membawanya ke bangku bar (duduk membelakangi kita, sesekali mengangkat cangkir) atau berdua ke meja bundar (duduk menyamping, minum, dan bergantian bicara dengan gelembung "…") → pulang. Jumlahnya mengikuti waktu (pagi 3, siang & senja 4, malam 2; HP maks. 3), kafe sudah berisi beberapa orang saat Lobby dibuka, kursi tidak pernah dipakai dua orang, dan saat hujan/salju mereka memakai mantel & membawa payung. Uji HP (CPU 4×): tetap ±27 fps.
- **v31 — Kafe** (`js/cafe.js`, alat gambar bersama di `js/paintkit.js`):
  - Panel *Suasana → Pemandangan* punya pilihan **Tempat: Kamar santai / Kafe**. Kafe Jepang modern yang hangat: dinding plester krem, plafon & kisi kayu oak, lampu kertas yang berayun, meja bar menghadap jendela besar dengan bangku tinggi, konter barista (rak cangkir, papan menu, mesin espresso, lemari roti), pintu dengan tirai noren, tanaman, meja bundar, dan jam dinding yang jarumnya mengikuti jam sebenarnya. Jendela memakai ruang yang sama dengan kamar, jadi 6 pemandangan + cuaca (termasuk cuaca nyata) tetap berlaku.
  - **Barista** bolak-balik: membuat kopi di mesin (uap mengepul), membawanya ke konter, lalu kembali.
  - **Meja kita**: cangkir (latte & matcha dengan latte art, kopi susu, atau ocha di yunomi) dan roti (croissant, melon pan, sando buah). Isi minuman turun tiap ±1/6 dengan animasi cangkir terangkat seperti diminum; roti tergigit bertahap lalu tinggal remah. Setelah keduanya habis ±1 menit, **lengan pelayan** mengambil cangkir & piring lama lalu mengantar pesanan baru (denting cangkir kalau suara alam menyala). Tanpa Fokus: minuman ±20 menit, roti ±14 menit (hanya berjalan saat Lobby terbuka di Kafe). Dengan **Fokus**: satu porsi habis tepat di akhir sesi fokus, pesanan baru datang saat istirahat dimulai.
  - Suara otomatis di Kafe: obrolan kafe, plus hujan/badai dari luar yang lebih pelan. Efek suara pendek (`ambient.sfx`) hanya berbunyi kalau suara alam sudah aktif.
  - Lukisan kafe di-cache seperti kamar (kunci memuat tempat; `PAINT_V` naik ke `p6`, maks. 8 suasana di IndexedDB). Uji HP (CPU 4×): ±27 fps, lukisan pertama ±11 detik.
- **v30 — cuaca & waktu nyata** (`js/weather.js`):
  - Panel *Suasana → Pemandangan* punya switch **Ikuti cuaca & waktu nyata**. Lokasi dari GPS (sekali minta izin; nama kotanya dari BigDataCloud reverse geocoding) atau cari kota (Open-Meteo Geocoding). Saat aktif, pilihan cuaca & waktu manual disembunyikan; label di samping tanggal jadi mis. *Batam · 28° · hujan ringan*.
  - Cuaca dari [Open-Meteo](https://open-meteo.com) (gratis, tanpa key, data CC BY 4.0 — kredit tampil di panel): kode cuaca WMO dipetakan ke cerah/berawan/kabut/hujan/salju/badai; pagi/siang/senja/malam dihitung dari jam terbit & terbenam di lokasi itu. Dicek saat Lobby dibuka dan tiap menit (diambil ulang kalau sudah ±25 menit), data terakhir disimpan untuk offline. Koordinat dibulatkan ±1 km dan hanya disimpan di perangkat.
  - **Kelompok cuaca**: lukisan kini dibuat per *cerah / mendung / salju* (`paintWeather`), bukan per 6 cuaca. Berawan ↔ hujan ↔ badai ↔ kabut tidak melukis ulang: hujan mulai turun perlahan dan langit menggelap memudar (±1,5 detik). Variasi lukisan per lokasi turun dari 24 ke 12, jadi cache lebih sering terpakai (`PAINT_V` naik ke `p5`).
  - Lukisan untuk waktu berikutnya (mis. senja) disiapkan di waktu senggang ±20 menit sebelumnya, baik untuk waktu nyata maupun waktu *Otomatis*. Saat aplikasi dibuka, cuaca diambil dulu sebelum lukisan disiapkan.
- **v29 — Lobby mulus & UI lebih ringkas**:
  - **Performa Lobby**: kanvas dibatasi 1,5× resolusi layar (lukisan sudah lembut, jadi tetap tajam), HP/tablet memakai 30 fps, dan grain film kini lapisan CSS yang digeser compositor, bukan digambar ulang tiap frame. Hasil uji HP (CPU 4× lebih lambat): animasi ±15 → ±29 fps, lukisan pertama ±16 → ±8 detik. Opsi *Hemat baterai* dihapus karena HP otomatis memakai mode ringan.
  - **Ganti suasana tanpa "melukis dari nol"**: lukisan lama tetap tampil (dengan tanda kecil *Menyiapkan suasana baru…*) sampai lukisan baru selesai, lalu memudar ±0,9 detik; lampu menyala/padam perlahan. Tombol *Acak* dihapus.
  - **Tab suara ringkas**: yang sedang berbunyi tampil di atas dengan slider; suara lain berupa kisi ikon (ketuk untuk menyalakan). *Simpan racikan* (kolom nama di panel, bukan `prompt()`), *Tambah suara sendiri*, dan *Matikan semua* ada di menu *Lainnya*.
  - **Satu timer tidur** (`js/sleep.js`) untuk menu player dan Lobby: memelan 90 detik terakhir (musik + suara alam), layar Lobby meredup di 10 menit terakhir (sebelumnya nilai redup tidak pernah dipakai), plus pilihan *Akhir lagu ini* di keduanya. Label hitung mundur di player tidak lagi hilang saat status player berubah.
  - **Lebih ringan**: putar/jeda/ganti lagu hanya memperbarui baris yang diputar (`ui.updatePlaying`), mencatat riwayat tidak menggambar ulang daftar, dan setelan Lobby disimpan tanpa render ulang aplikasi (`store.saveUiQuiet`). Hitungan sesi Fokus disimpan per hari.
  - **Bar atas lebih bersih**: tombol tema dihapus; tema tetap di *Setelan → Umum* dan `Ctrl+K`.
- **v28 — Lobby lebih cepat**: lukisan kamar dibuat sekali pada resolusi tetap lalu disimpan di memori dan IndexedDB (WebP, maks. 6 suasana), jadi membuka Lobby lagi langsung tampil dan setelah aplikasi dibuka ulang hanya perlu ±0,3–0,8 detik. Beberapa detik setelah aplikasi dibuka, lukisan suasana saat ini disiapkan di waktu senggang (`requestIdleCallback`); kalau Lobby dibuka sebelum selesai, pekerjaan itu dilanjutkan, bukan diulang. Pelukis kuas kini berupa generator yang berhenti sejenak setiap jatah waktu frame habis (warp, pembacaan piksel per pita, sapuan, tepi, bloom), sehingga tidak ada langkah yang membuat layar macet lama. Perbaikan: Lobby yang dibuka ulang tidak lagi diam; sambungan pita atas/bawah di layar HP kini halus.
- **v27 — Lobby → lirik**: klik bar musik di Lobby untuk langsung membuka halaman lirik. Memakai View Transitions API (artwork, judul, dan channel "terbang" ke kepala halaman lirik; latar memudar) dengan cadangan animasi CSS untuk browser yang belum mendukung. Entri riwayat Lobby ditukar dengan lirik, jadi tombol Back menutup lirik. Thumbnail yang tidak tersedia di YouTube kini diganti otomatis (mencoba ukuran lain, lalu kotak bergradasi dengan ikon musik).
- **v26 — rekaman suara asli**: suara alam sekarang memakai rekaman asli dari koleksi open-source Moodist (lisensi CC0 / Pixabay, rincian di `sounds/CREDITS.md`), dipotong, disamakan kekerasannya, dan dikompres (±8,6 MB total). File hanya diunduh saat suaranya dinyalakan, lalu disimpan di cache terpisah sehingga jalan offline dan tidak diunduh ulang setiap update. Diputar berulang dengan crossfade equal-power (dijadwalkan ±90 detik ke depan supaya tetap mulus di tab latar), plus pembatas lembut di master supaya tidak pecah. Kalau file gagal dimuat, suara sintetis dipakai sebagai cadangan. Suara baru: hujan deras, burung camar, burung hantu, restoran ramai, kucing mendengkur; badai memakai hujan deras, pantai memakai burung camar, hutan malam memakai burung hantu.
- **v25 — bahasa Inggris & suara baru**:
  - **Pilihan bahasa**: Setelan → Umum → *Bahasa / Language*, `Ctrl+K` → “Language: English”, atau langsung di layar sambutan. Pengguna baru mengikuti bahasa browser; pengguna lama tetap bahasa Indonesia. Teks diterjemahkan oleh `js/i18n.js` dengan kamus di `js/i18n-en.js` (termasuk toast, dialog, menu yang muncul belakangan); judul lagu, nama playlist, tag, dan lirik ditandai `translate="no"` sehingga tidak ikut diubah. Tanggal & jam mengikuti bahasa, dan *Terjemahkan* lirik menerjemahkan ke bahasa yang dipilih.
  - **Hujan & petir baru**: hujan berlapis (desis yang dibentuk, gemuruh jauh, tetes halus, "plink" gelembung, tetes besar di kusen, gema ruang, intensitas naik-turun); petir berupa retakan (sambaran dekat) lalu gemuruh bergulung dengan beberapa pantulan dan gema panjang.
  - **Suara baru**: *Kafe ramai* (obrolan banyak orang yang disintesis dengan formant suara, dengung ruangan, denting cangkir, mesin espresso), *Orang ngobrol*, *Ketikan keyboard*, *Jam dinding*, *Kereta*, *Kipas angin*, *Lalu lintas* (kota sekarang memakai suara lalu lintas).
  - **Perbaikan**: pengaturan suara alam tidak lagi kembali ke setelan awal tiap menit. Mengatur suara sendiri otomatis mematikan *Ikuti suasana*.
- **v24 — lebih ringkas & bersih**:
  - **Font Poppins** di seluruh aplikasi (di-host sendiri di `fonts/`, lisensi SIL OFL).
  - **Kolom serbaguna**: kolom di bar atas untuk mencari *dan* menambah — tempel link YouTube (satu atau banyak) langsung masuk ke playlist yang sedang dibuka, ketik teks untuk mencari. Tombol **Tambah** (atau `A`) membuka panel lengkap (pilih playlist, cari di YouTube, dari library, import playlist, banyak link) sebagai kartu melayang, jadi daftar lagu tidak lagi terdorong ke bawah.
  - **Mulai cepat** jadi satu baris (progres + langkah berikutnya), daftar lengkap bisa dibuka.
  - **Header playlist**: Putar, Acak, satu tombol **Urutan & tampilan** (menu berisi urutan dan kepadatan daftar), dan ⋮. Baris lagu cukup ♥ dan ⋮ (naikkan/turunkan/ditonton ada di ⋮, urutan tetap bisa digeser).
  - Kaki sidebar jadi deretan ikon (Cloud Sync, Backup, Statistik, Yang baru).
  - **Lobby minimalis**: hanya Kamar santai. Empat ikon kecil di kanan atas — **Suasana** (tab Pemandangan & Suara alam, `S`), **Timer** (tab Fokus/Pomodoro & Timer tidur, `T`), Setelan, Tutup. Fokus & timer tampil sebagai widget kecil hanya saat aktif. Bar musik tipis di bawah (artwork dengan cadangan ukuran lain kalau thumbnail tidak ada), nama lokasi di samping tanggal, warna jam mengikuti cahaya (pagi kebiruan, senja oranye, malam krem), angka jam bergulir. Mode/latar lain dan unggah gambar latar dihapus (cuaca & lokasinya sudah ada di Kamar santai).
  - **Lukisan lebih manusiawi**: garis seperti digambar tangan (tidak ada yang lurus sempurna), sapuan kuas meruncing dengan jejak bulu kuas kering, terang sedikit hangat & bayangan sedikit dingin, dan barang-barang kecil (polaroid di tali lampu, bingkai foto, catatan tempel, kabel laptop, gumpalan kertas, pensil).
- **Lobby (v20, disederhanakan di v24)**: tombol sofa di bar atas (atau `B`) membuka layar santai penuh dengan Kamar santai, Fokus (Pomodoro) dan Timer tidur.
  - **13 suara alam disintesis langsung di browser** (tanpa file, jalan offline): hujan, petir, angin, ombak, api unggun, jangkrik, burung, sungai, kafe, piringan hitam, brown/pink/white noise. Mixer per suara, volume utama, preset, simpan racikan sendiri, dan **tambah suara sendiri** dari file audio (disimpan di perangkat).
  - Jam besar + sapaan (bisa pakai nama panggilan), lagu yang diputar dengan kontrol, baris lirik yang sedang dinyanyikan, tombol otomatis tersembunyi saat diam, mode hemat baterai, layar tetap menyala, opsi buka Lobby saat aplikasi dibuka. Suara alam tetap berbunyi setelah Lobby ditutup (ikon di player bawah).
- **v19**: error YouTube API sekarang menjelaskan penyebab persisnya (API belum diaktifkan di project, pembatasan website/API, key salah, kuota habis) beserta cara memperbaikinya; tombol **Tes key** di Setelan → Umum; permintaan ke API mengirim alamat lengkap halaman sehingga *Website restrictions* berbasis path ikut cocok.
- **v18 (dari review QA kedua)**:
  - **Mulai cepat**: kartu checklist langkah awal (tambah lagu, putar, API key, backup, pasang aplikasi) yang tercentang otomatis; bisa disembunyikan dan dibuka lagi lewat `Ctrl+K`.
  - **Apa yang baru**: muncul sekali setelah update (juga di sidebar → *Yang baru*).
  - **Mix untukmu**: rekomendasi lokal dari library sendiri (sering/lama tidak diputar, channel & tag favorit), berganti tiap hari.
  - **Periksa video rusak** (⋮ playlist): deteksi video dihapus/privat atau yang hanya bisa diputar di YouTube; tampilkan atau hapus sekaligus. Video yang gagal diputar juga ditandai otomatis.
  - **Terjemahan lirik** ke Bahasa Indonesia (MyMemory, gratis tanpa key; disimpan per lagu).
  - **Transisi halus antar lagu** (fade, ⋮ player). Crossfade sejati tidak mungkin dengan satu player YouTube.
  - **Export untuk Spotify / Apple Music**: daftar *Artis - Judul* atau CSV untuk TuneMyMusic/Soundiiz.
  - Filter cepat **Baru (7 hari)** dan **Tidak tersedia**, tombol tema di bar atas, pintasan `Q` (antrean) dan `F` (favorit), tooltip tombol menampilkan pintasannya.
- **Video tersembunyi secara bawaan (v17)**: di PC maupun HP yang tampil cukup player bawah; tekan ikon 🎥 di player (atau tombol `V`) untuk menampilkan video, tekan lagi untuk menyembunyikan. Musik tetap jalan saat video disembunyikan.
- **Tampilan HP (v16)**: mini player berupa kartu melayang di atas navigasi bawah dengan garis progres tipis; ikon 🎥 di mini player menampilkan/menyembunyikan video (musik tetap jalan); baris lagu lebih ringkas (judul 2 baris + channel, hati hanya tampil kalau favorit); kepala layar *Sedang diputar* tetap terlihat saat digulir. Perbaikan: daftar "Berikutnya" tidak lagi bocor di bawah mini player.
- **Ganti ke versi audio (v15)**: di layar lirik (atau ⋮ player) cari versi *Artis - Topic* / *Official Audio* yang durasinya sama dengan lirik, lalu **Ganti & putar** (posisi di playlist tetap, MV tetap di library) atau **Tambah di sebelahnya**. Memakai API key YouTube yang sama dengan *Cari di YouTube* (1 pencarian ±100 unit kuota).
- **Sinkron lirik (v13–v14)**: kalau durasi video beda dari versi audio (MV dengan intro), panel langsung meminta satu ketukan pada baris yang sedang terdengar; ada juga tombol *Perkiraan: intro +X dtk* dan *Sudah pas*. kalau lirik meleset (biasanya karena MV punya intro/adegan tambahan), tekan **Sinkronkan** di panel lirik lalu ketuk baris yang sedang dinyanyikan, atau geser ±0,5 detik (tombol `[` / `]`). Pengaturannya diingat per video.
- **Perintah cepat** (`Ctrl+K` / `⌘K`, atau tombol di bar atas): lompat ke playlist, koleksi, tag, lagu, atau jalankan aksi (tambah, cari, statistik, tema, mode tampilan, dll.)

---

## Menjalankan

ES modules dan player YouTube butuh halaman dibuka lewat `http(s)://`, **bukan** `file://`.

```bash
cd mytube-vault
python3 -m http.server 8080
# buka http://localhost:8080
```

Atau `npx serve .` — server statis apa pun bisa.

> Enkripsi memakai WebCrypto, yang hanya tersedia di HTTPS atau `localhost`.

### Deploy ke GitHub Pages

1. Buat repo baru, push isi folder ini (`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `icons/`).
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / root.
3. Buka `https://<username>.github.io/<repo>/`.

Bisa juga Vercel, Netlify, Cloudflare Pages, atau bucket static website (Huawei OBS / AWS S3) — tidak ada langkah build.

---

## Versi Android

Aplikasinya PWA: satu kode yang sama untuk desktop dan Android, tanpa Play Store.

**Pasang di HP (sekali saja):**
1. Deploy dulu ke GitHub Pages (HTTPS wajib, `localhost` di laptop tidak bisa diakses dari HP).
2. Buka URL-nya di **Chrome Android**.
3. Ketuk menu ⋮ → **Install app / Tambahkan ke layar utama**. Bisa juga lewat tombol **Pasang aplikasi** di menu Playlist (muncul kalau Chrome mengizinkan).
4. Buka MyTube Vault dari ikon di layar utama.

**Menambah video dari aplikasi YouTube:** buka video → **Bagikan** → pilih **MyTube Vault** (muncul setelah aplikasi dipasang) → pilih playlist → **Tambah**.

**Sinkron dengan laptop:** di HP buka **Setelan → Cloud Sync**, tempel token yang sama, lalu **Pakai Gist yang ada**.

**Iklan & YouTube Premium di HP:** player memakai login YouTube di **Chrome** HP. Pastikan Chrome sudah login ke akun Premium (buka youtube.com di Chrome, cek avatar).

**Mau file APK?** Bungkus PWA ini lewat [PWABuilder](https://www.pwabuilder.com): masukkan URL GitHub Pages → *Package for stores* → **Android** → download. Hasilnya aplikasi Trusted Web Activity yang tetap memakai Chrome (jadi login Premium ikut), dan otomatis ter-update setiap kamu push ke GitHub Pages.

**Menambah lagu di HP:** buka playlist → tombol **+** (atau ⋮) → pilih:
- **Tempel link**: kolom Tambah, tombol *Tempel* membaca clipboard.
- **Cari di YouTube**: ketik judul, ketuk **+** di hasilnya. Butuh YouTube Data API key gratis (sekali saja, *Setelan → Umum → Pencarian YouTube*; ±100 pencarian/hari). Tanpa key tersedia tombol *Buka pencarian YouTube*.
- **Dari library**: centang lagu yang sudah pernah ditambahkan.
Kolom cari di atas hanya mencari di library; kalau tidak ketemu muncul tombol *Cari di YouTube*.

**Dengar di latar belakang / layar mati:** player YouTube di halaman web berhenti saat aplikasi ditinggal atau layar mati — sejak Januari 2026 YouTube sengaja memblokir pemutaran di latar belakang di browser HP untuk akun non-Premium, jadi ini tidak bisa diakali dari aplikasi web. Saat aplikasi dibuka lagi, lagu dilanjutkan otomatis dari posisi terakhir (v43). Selama aplikasi terbuka, notifikasi, layar kunci, dan tombol media keyboard menampilkan judul, sampul, dan tombol sebelumnya/berikutnya yang mengikuti antrean MyTube Vault (v41). Untuk dengar di latar belakang, pakai **Putar di aplikasi YouTube** (player layar penuh atau menu ⋮): antrean (maks. 50 lagu) dibuka di aplikasi YouTube, yang dengan Premium bisa di latar belakang.

> Setelah update kode, service worker mengambil versi terbaru dari jaringan. Kalau tampilan belum berubah, tutup aplikasi lalu buka lagi.

---

## Menghubungkan GitHub Gist

1. Buat token khusus untuk aplikasi ini:
   - **Classic token** (paling simpel): <https://github.com/settings/tokens/new?scopes=gist&description=MyTube%20Vault> — centang **hanya** `gist`.
   - Atau **fine-grained token** dengan *Account permissions → Gists: Read and write*.
2. Di aplikasi: **Pengaturan → Cloud Sync** → tempel token → **Hubungkan**.
3. Pilih **Buat Gist baru** (perangkat pertama) atau **Pakai Gist yang ada** (perangkat/browser berikutnya).

Selesai — setiap perubahan otomatis tersimpan ke file `mytube-vault.json` di Gist private-mu.

**Perangkat kedua / setelah clear cache:** hubungkan token yang sama → *Pakai Gist yang ada* → pilih Gist bertanda **vault**. Data langsung dimuat.

---

## Cara kerja sync

```
UI → store.commit() → LocalStorage  (langsung, selalu)
                   ↘ sync.schedule()  (debounce)
                       → GET Gist (cek konflik) → PATCH Gist
```

Deteksi konflik memakai tiga titik waktu, bukan sekadar “siapa paling baru”, jadi jam perangkat yang berbeda tidak bisa membuat data tertimpa diam-diam:

| Kondisi | Tindakan |
|---|---|
| Versi cloud = versi saat sinkron terakhir | aman → kirim data lokal |
| Versi cloud = versi lokal | sudah sama → tidak perlu apa-apa |
| Cloud berubah, lokal **tidak** punya perubahan | ambil versi cloud diam-diam |
| Cloud berubah **dan** lokal juga berubah | dialog konflik: pakai lokal / pakai cloud |

Apa pun pilihannya, tidak ada yang benar-benar hilang: versi cloud lama tetap di riwayat revisi Gist, dan data lokal lama disimpan sebagai snapshot.

Sync dicek ulang saat aplikasi dibuka, saat kembali online, dan saat tab difokus lagi setelah > 1 menit. Saat tab disembunyikan, perubahan yang masih menunggu langsung dikirim.

---

## Format data

File di Gist (dan file export) memakai format yang sama:

```json
{
  "app": "mytube-vault",
  "version": 1,
  "encrypted": false,
  "updatedAt": "2026-10-22T12:00:00.000Z",
  "data": {
    "version": 1,
    "updatedAt": "2026-10-22T12:00:00.000Z",
    "videos": {
      "dQw4w9WgXcQ": {
        "youtubeId": "dQw4w9WgXcQ", "title": "Judul", "channel": "Channel",
        "duration": 213, "favorite": true, "watched": false, "tags": [],
        "firstAddedAt": "…", "updatedAt": "…"
      }
    },
    "playlists": [
      { "id": "pl_…", "name": "Musik", "createdAt": "…", "updatedAt": "…",
        "items": [ { "itemId": "it_…", "youtubeId": "dQw4w9WgXcQ", "addedAt": "…", "note": "" } ] }
    ],
    "settings": {
      "player": { "shuffle": false, "repeat": "all", "autoNext": true, "autoMarkWatched": true },
      "sync": { "autoSync": true, "debounceMs": 2000, "encryptionEnabled": false }
    }
  }
}
```

Dengan enkripsi, `data` diganti `crypto` (`kdf`, `iterations`, `cipher`, `salt`, `iv`) + `payload` (base64). `updatedAt` sengaja tetap terbuka supaya deteksi konflik bisa jalan tanpa passphrase.

Video yang awal/akhirnya dipotong punya field tambahan `"trim": [mulai, akhir]` dalam detik (0 = sisi itu tidak dipotong); video lain tidak membawa field ini.

Model `videos` (library global) + `playlists[].items` (urutan & referensi) dipilih supaya favorit/ditonton konsisten walau satu video ada di banyak playlist. Import juga menerima format sederhana lama (`playlists[].videos[]`).

Key di LocalStorage:

| Key | Isi |
|---|---|
| `mytube_vault_state_v1` | `data` + info koneksi `cloud` + state `ui` |
| `mytube_vault_snapshot_v1` | snapshot sebelum data terakhir ditimpa |
| `mytube_vault_gh_token` | token GitHub (tidak pernah ikut backup) |
| `mytube_vault_passphrase` | passphrase, hanya jika “Ingat di perangkat ini” dicentang |

---

## Struktur proyek

```
index.html          kerangka halaman
css/style.css       tampilan (tema terang/gelap, responsif)
js/main.js          titik masuk: muat kamus, pasang bagian aplikasi berurutan, mulai
js/app-state.js     objek bersama (player, state lokal, timer tidur, dialog yang dimuat belakangan)
js/app-library.js   render daftar/dock, ubah urutan, tambah lagu & pratinjau, urungkan
js/app-actions.js   menu lagu/playlist/player, pilih banyak, tag, bagikan, Wrapped, Spotify, antrean teman
js/app-input.js     klik & shortcut keyboard, panel, gestur, form tambah, kolom serbaguna
js/app-events.js    event store/player/sync, notifikasi media, mini player, latar belakang HP, Lobby, sesi
js/kv.js            penyimpanan kunci-nilai di IndexedDB (state, log putar, salinan)
js/merge.js         gabung tiga arah untuk sinkron
js/wrapped.js       Wrapped tahunan & "Setahun lalu"
js/romanize.js      cara baca lirik (Hangul, kana, pinyin); js/pinyin-data.js = kamus pinyin
js/together.js      kirim/terima lagu ke antrean teman
js/spotify.js       import daftar lagu Spotify (CSV / "Artis - Judul")
js/minipip.js       mini player mengambang (Document Picture-in-Picture)
js/autobackup.js    salinan otomatis mingguan + pengingat unduh backup
vendor/             lisensi pihak ketiga (data pinyin-pro, MIT)
js/store.js         state, normalisasi data, LocalStorage, operasi playlist/video
js/sync.js          sync manager: debounce, offline, konflik, riwayat, enkripsi
js/gist.js          klien GitHub Gist REST API
js/envelope.js      format file backup (plain / terenkripsi)
js/crypto.js        PBKDF2 + AES-GCM (WebCrypto)
js/player.js        YouTube IFrame API: queue, shuffle, repeat, auto-next
js/parser.js        link YouTube → video ID, multi-paste
js/metadata.js      thumbnail, judul (oEmbed → noembed.com), antrean pengambilan
js/ui.js            fungsi render (sidebar, daftar, dock, antrean, banner)
js/dialogs.js       modal, toast, menu, dialog passphrase/konflik
js/settings.js      dialog Pengaturan (Cloud Sync, Backup & Riwayat, Umum)
js/utils.js         helper (format waktu, sort/filter, download, clipboard)
js/mobile.js        khusus HP: tombol Back, geser-urut sentuh, PWA, share target
js/share.js         link berbagi playlist (kompresi ke URL, validasi saat dibuka)
js/stats.js         log putar & waktu dengar lokal, ringkasan statistik
js/lyrics.js        lirik LRCLIB: pembersih judul, parser LRC, panel lirik
js/tint.js          warna aksen dari thumbnail lagu yang diputar
js/palette.js       command palette (Ctrl+K) + pencocokan fuzzy
js/recommend.js     rekomendasi lokal "Mix untukmu"
js/health.js        cek video dihapus/privat (YouTube API / oEmbed)
js/onboard.js       kartu Mulai cepat + Apa yang baru
js/lobby.js         Lobby: jam, lirik, suasana, suara alam, Fokus, timer tidur
js/sleep.js         timer tidur bersama (menu player & Lobby)
js/seekbar.js       bilah progres yang bisa ditarik + arsir bagian yang dipotong
js/trim.js          dialog potong awal/akhir lagu (lewati intro & outro)
js/playerbar.js     bilah player bawah: geser, volume, transisi halus, potong
js/panels.js        video melayang (tempel ke pojok), ruang toast, tarik urutan antrean
js/lobby-host.js    perantara Lobby: modul Lobby dimuat saat pertama dibutuhkan
js/session.js       lanjutkan sesi terakhir (antrean, lagu, posisi)
js/nowpanel.js      panel Sedang diputar di sisi kanan (PC lebar)
js/deck.js          v49: strip layar Deck, cuplikan lirik HP, cincin progres piringan
js/knob.js          v49: kenop putar (seret, roda, keyboard, getar per klik)
js/knobs-ui.js      v49: dialog Timer tidur (kenop) & Kenop suasana (dimuat saat dipakai)
js/mood.js          v49: pemetaan tag → suasana & susun antrean kenop suasana (murni)
js/crate.js         v49: Bongkar rak (urutan murni + dialog kartu geser)
js/autotag.js       tag otomatis dari judul (live, cover, remix, …)
js/seasons.js       dekorasi musiman Lobby (Natal, Tahun Baru, Imlek, Lebaran, Agustusan)
js/titles.js        judul bersih (buang "(Official Video)", "[HD]", …) untuk tampilan
js/dupes.js         kunci lagu & kelompok lagu ganda; js/dupes-ui.js = dialog gabung
js/addpreview.js    pratinjau "Banyak link" (baru / sudah ada / dobel / tidak valid)
js/ytlist.js        import playlist YouTube tanpa API key (player tersembunyi)
js/swipe.js         geser baris lagu di HP (putar berikutnya / tambah ke playlist)
js/navdrag.js       tarik urutan playlist di daftar samping
js/mediasession.js  kontrol di notifikasi, layar kunci & tombol media keyboard
js/weather.js       cuaca & waktu nyata untuk Lobby (Open-Meteo, cari kota, GPS)
js/cafe.js          Kafe: interior, sprite, barista, kopi & roti di meja kita, pelayan
js/visitors.js      pengunjung Kafe (gambar orang + siklus masuk/pesan/duduk/pulang)
js/paintkit.js      alat gambar bersama Kamar & Kafe (ruang virtual, warna, cahaya, kayu, daun)
js/scenes.js        penjalan animasi canvas Lobby
js/room.js          scene Kamar santai: lokasi, cuaca, waktu + suara yang cocok
js/paint.js         pelukis sapuan kuas untuk Kamar santai
js/i18n.js          pilihan bahasa + penerjemah tampilan
js/i18n-en.js       kamus Indonesia → Inggris
sounds/             rekaman suara alam (MP3, CC0/Pixabay) + CREDITS.md
fonts/              Poppins (woff2, SIL OFL)
js/ambient.js       suara alam sintesis (Web Audio) + suara sendiri
js/idb.js           penyimpanan file besar di perangkat (IndexedDB)
sw.js               service worker (kerangka aplikasi offline)
manifest.webmanifest  metadata PWA (nama, ikon, share target, shortcut)
icons/              ikon aplikasi (biasa + maskable untuk Android)
tests/              unit test logika inti
```

### Menjalankan test

```bash
node --test tests/logic.test.mjs
```

Mencakup parser link, migrasi format lama, operasi store, envelope + enkripsi, gabung sinkron tiga arah, acak rapi, romanisasi lirik, parser daftar Spotify, link antrean, Wrapped, dan alur sync lengkap (buat Gist, push, auto-pull, konflik, enkripsi, offline → online) dengan GitHub API tiruan.

---

## Keamanan & privasi

- Token disimpan di LocalStorage browser dan hanya dikirim ke `api.github.com`. Pakai token **khusus aplikasi ini** dengan izin **gist saja**, di perangkat pribadi. Token bisa dicabut kapan saja di GitHub.
- Gist dibuat **private** (secret). Gist secret tidak terdaftar publik, tapi siapa pun yang tahu URL-nya bisa melihat — aktifkan enkripsi kalau ingin isinya benar-benar tertutup.
- Lupa passphrase = backup terenkripsi tidak bisa dibuka. Simpan di password manager.
- Layanan luar yang dihubungi: YouTube (player, thumbnail, oEmbed judul), noembed.com (cadangan pengambil judul), api.github.com. Hanya kalau *Ikuti cuaca & waktu nyata* aktif: api.open-meteo.com & geocoding-api.open-meteo.com (koordinat dibulatkan ±1 km), dan api.bigdatacloud.net sekali saat tombol GPS ditekan (untuk nama kota).

## Batasan yang perlu diketahui

- **Judul video** diambil lewat oEmbed tanpa API key; kalau gagal, judul terisi otomatis saat video diputar, atau bisa diubah manual. Durasi terisi setelah video pertama kali diputar.
- **Video dengan embed dimatikan pemiliknya** tidak bisa diputar di player — tersedia tombol “Buka di YouTube”.
- Ketentuan YouTube mewajibkan player terlihat minimal 200×200 px, jadi mode “audio saja” sengaja tidak disediakan. Pemutaran di background HP mengikuti kebijakan browser.
- **Putar di latar belakang / layar mati** di Android mengikuti kebijakan YouTube dan Chrome; kontrol di notifikasi bersifat best-effort karena audio berasal dari iframe YouTube.
- LocalStorage umumnya dibatasi ±5 MB — cukup untuk puluhan ribu video. Ukuran saat ini terlihat di *Pengaturan → Umum*.
- GitHub membatasi request yang membuat konten; karena itu ada jarak minimal 8 detik antar-penyimpanan. Kalau tetap kena limit, sync dicoba ulang otomatis.

## Status rekomendasi review QA

**Sudah ada sebelum review** (klaim review tidak berlaku): validasi & pratinjau import + snapshot sebelum menimpa, antrean metadata dengan batas paralel, service worker/offline shell, `loading="lazy"` + `decoding="async"`, badge durasi & total durasi playlist, Urungkan saat hapus dari playlist, konfirmasi kosongkan/hapus playlist, toast `aria-live`, `lang="id"`, `prefers-reduced-motion`, `:focus-visible`, escape HTML untuk semua teks pengguna (anti-XSS), penanganan penyimpanan penuh.

**Dikerjakan di putaran ini:** fallback/timeout player, banner offline, penangkap error global, peringatan kuota, batas ukuran file import, pilih banyak + aksi massal, timer tidur, kecepatan putar, riwayat + lanjut posisi, muat otomatis saat gulir, sorotan pencarian + tombol hapus, debounce 250 ms, pintasan keyboard + modal `?`, skip link, judul iframe, toast yang bisa ditutup/dijeda, animasi favorit, sorot item baru, duplikat & urutkan playlist.

**Sengaja tidak dikerjakan:**
- *Mode audio saja, unduh video untuk offline, pemilih kualitas*: melanggar ketentuan YouTube / API kualitas sudah tidak berpengaruh sejak YouTube mengatur kualitas otomatis.
- *Putar di latar belakang di dalam aplikasi web*: sudah dicoba, player YouTube menjeda dirinya sendiri; solusinya **Putar di aplikasi YouTube**.
- *Picture-in-Picture tombol sendiri*: video ada di iframe YouTube (lintas domain), jadi tidak bisa dipanggil dari aplikasi; pakai tombol layar penuh → Home di Android.
- *Library React (react-window, zod, p-queue), Sentry/analitik, CDN, A/B test, kolaborasi & follow pengguna*: aplikasi ini sengaja tanpa build step dan tanpa server; GitHub Pages sudah memakai CDN + kompresi.
- *Virtualisasi penuh*: diganti muat-bertahap 200 item saat digulir — cukup untuk ribuan video tanpa menambah kerumitan.

**Ide lanjutan yang sudah dikerjakan:** import playlist YouTube, tag, link berbagi, statistik, lirik, shortcut `L`/`Y`, kolom tambah yang tetap terlihat saat menggulir.

**Ide yang sengaja tidak diambil:** *Dexie/IndexedDB* (localStorage ±5 MB cukup untuk ±20 ribu lagu, ada peringatan saat hampir penuh, dan data juga tersimpan di Gist), *Firebase/Supabase + login + playlist kolaboratif* (butuh server & akun; sinkron lintas perangkat sudah lewat Gist milikmu), *mode audio saja / PiP* (dibatasi aturan & teknis player YouTube), *framework React/Tailwind/Vite* (aplikasi ini sengaja tanpa build step).

## Ide pengembangan berikutnya

- Pindah penyimpanan ke IndexedDB untuk library yang sangat besar
- UI tag/kategori (field `tags` sudah ada di data model) dan smart playlist berbasis tag
- Bulk edit (pilih banyak video sekaligus)
- Merge otomatis saat konflik (saat ini pilih salah satu versi)
- Import dari URL playlist YouTube (butuh YouTube Data API key)
