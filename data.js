// EDIT ISI WEB DI SINI. Proyek video: isi yt dengan ID video YouTube (bagian setelah v=) untuk thumbnail HD otomatis. Taruh gambar/PDF di folder assets/, lalu tulis path-nya.

const PROYEK = [
  { judul: "SpinGO Laundry", jenis: "web", label: "Web app laundry, hosting Railway",
    isi: "Website layanan laundry antar-jemput: katalog layanan dengan filter, pemesanan online, pelacakan pesanan lewat dashboard, serta tombol WhatsApp dan peta lokasi. Dikerjakan sebagai proyek freelance.",
    gambar: "https://spingo-app-production.up.railway.app/images/hero.jpg", link: "https://spingo-app-production.up.railway.app/" },
  { judul: "Koperasi We Are UI", jenis: "uiux", label: "UI/UX aplikasi mobile",
    isi: "Aplikasi mobile koperasi mahasiswa: daftar anggota, pengajuan pinjaman motor dan kasbon, serta pelacakan status. Dirancang di Figma saat magang 2026.",
    gambar: "assets/koperasi-wau.jpg", link: "flow-koperasi-wau.html", linkTeks: "Lihat flow" },
  { judul: "Website Destinasi Wisata", jenis: "web", label: "PHP & MySQL",
    isi: "CRUD destinasi, pencarian per kategori dan provinsi, galeri foto, tampilan responsif.",
    gambar: "assets/destinasi-wisata.jpg", link: "" },
  { judul: "i-Connect", jenis: "uiux", label: "UI/UX aplikasi mobile",
    isi: "Perancangan alur dan antarmuka di Figma, dari user flow sampai handoff.",
    gambar: "", link: "" },
  { judul: "Fitur Ijazah Unpad", jenis: "uiux", label: "UI/UX fitur mobile",
    isi: "Desain dan prototype fitur ijazah di Figma, siap diserahkan ke developer.",
    gambar: "", link: "" },
  { judul: "Website Festival Musik", jenis: "web", label: "HTML, CSS, JavaScript",
    isi: "Website festival musik dengan halaman lineup (The Fame, The Star), tiket harian, merchandise, dan desain responsif di berbagai perangkat.",
    gambar: "assets/festival-musik.jpg", link: "" },
  { judul: "CRUD Penilaian Rapor", jenis: "web", label: "PHP, MySQL, XAMPP",
    isi: "Aplikasi penilaian rapor dengan login, dashboard murid, serta input, ubah, dan hapus nilai.",
    gambar: "assets/crud-rapor.jpg", link: "" },
  { judul: "Forecasting Harga Beras Jawa Tengah", jenis: "data", label: "Big Data, Python",
    isi: "Tugas mata kuliah Big Data: forecasting harga beras di Jawa Tengah. Mencakup analisis tren harga historis, visualisasi, dan model prediksi.",
    gambar: "assets/data-beras.jpg", link: "" },
  { judul: "Aplikasi Komunitas Wisata Jakarta", jenis: "uiux", label: "UI/UX di Figma",
    isi: "Aplikasi komunitas untuk mencari teman baru di tempat wisata viral Jakarta: halaman eksplorasi, discovery, dan ulasan.",
    gambar: "assets/uiux-wisata-jakarta.jpg", link: "" },
  { judul: "Content Strategist & Videografer TikTok", jenis: "video", label: "@razzanslh",
    isi: "Merancang konsep konten dan merekam video untuk akun TikTok @razzanslh, dengan jutaan views dan kerja sama brand.",
    gambar: "assets/tiktok.jpg", link: "https://www.tiktok.com/@razzanslh" },
  { judul: "Videografer Magang, Indomarco", jenis: "video", label: "PT Indomarco Prismatama",
    isi: "Kameramen untuk video edukasi pelatihan pramuniaga toko saat magang di PT Indomarco Prismatama.",
    gambar: "assets/indomarco.jpg", link: "" },
  { judul: "Video Pembelajaran Pajak", jenis: "video", label: "Videografi & editing",
    isi: "Produksi dan editing video materi pajak internasional untuk dosen, dipublikasikan di kanal YouTube latifah official.",
    gambar: "assets/video-pajak.jpg", yt: "", link: "https://www.youtube.com/@latifahofc" },
];

// file: path PDF/gambar sertifikat, contoh "assets/sertifikat-1.pdf"
const SERTIFIKAT = [
  { judul: "Revolusi Deployment: Bangun Website dengan AI Assist dan Deploy Instan + Secure di EdgeOne", penerbit: "Codepolitan", tahun: "Mar 2026", file: "assets/sertifikat-codepolitan-edgeone.pdf" },
  { judul: "Generative AI", penerbit: "MyEduSolve", tahun: "Mei 2025", file: "assets/sertifikat-generative-ai.pdf" },
  { judul: "Webinar: Pengantar AI dan Usecase Sederhana dengan Hackathon", penerbit: "ONE Indonesia", tahun: "Jun 2025", file: "assets/sertifikat-webinar-ai-hackathon.pdf" },
  { judul: "Incubator Development & Entrepreneurship Advancement Expo 2025", penerbit: "Universitas Tarumanagara", tahun: "Feb 2025", file: "assets/sertifikat-untar-idea-expo.pdf" },
];

const TULISAN = [
  { jenis: "Skripsi", judul: "Judul skripsi", ringkasan: "Ringkasan 2–3 kalimat: masalah, metode, dan hasil.", file: "" },
  { jenis: "Jurnal", judul: "Judul jurnal", ringkasan: "Nama jurnal, tahun terbit, dan ringkasan singkat.", file: "" },
];
