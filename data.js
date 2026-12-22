// EDIT ISI WEB DI SINI. Proyek video: isi yt dengan ID video YouTube (bagian setelah v=) untuk thumbnail HD otomatis. Taruh gambar/PDF di folder assets/, lalu tulis path-nya.

const PROYEK = [
  { judul: "SpinGO Laundry", jenis: "web", label: "Web app laundry, hosting Railway",
    isi: "Website layanan laundry antar-jemput: katalog layanan dengan filter, pemesanan online, pelacakan pesanan lewat dashboard, serta tombol WhatsApp dan peta lokasi. Dikerjakan sebagai proyek freelance.",
    gambar: "https://spingo-app-production.up.railway.app/images/hero.jpg", link: "https://spingo-app-production.up.railway.app/" },
  { judul: "Koperasi We Are UI", jenis: "uiux", label: "UI/UX aplikasi mobile",
    isi: "User flow, desain, prototype di Figma, sampai handoff ke developer. Dikerjakan saat magang 2026.",
    gambar: "", link: "" },
  { judul: "Website Destinasi Wisata", jenis: "web", label: "PHP & MySQL",
    isi: "CRUD destinasi, pencarian per kategori dan provinsi, galeri foto, tampilan responsif.",
    gambar: "", link: "" },
  { judul: "i-Connect", jenis: "uiux", label: "UI/UX aplikasi mobile",
    isi: "Perancangan alur dan antarmuka di Figma, dari user flow sampai handoff.",
    gambar: "", link: "" },
  { judul: "Fitur Ijazah Unpad", jenis: "uiux", label: "UI/UX fitur mobile",
    isi: "Desain dan prototype fitur ijazah di Figma, siap diserahkan ke developer.",
    gambar: "", link: "" },
  { judul: "Website Konser Musik", jenis: "web", label: "HTML, CSS, JavaScript",
    isi: "Website dengan halaman informasi, pendaftaran, dan desain responsif di berbagai perangkat.",
    gambar: "", link: "" },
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
