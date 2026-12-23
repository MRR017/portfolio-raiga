// Real fallback data aligned with portfolio.db and implemented interactive demos.
// No synthetic metrics, fake testimonials, or invented project histories.

export const defaultProfile = {
  logo_text: 'Raiga.',
  hero_greeting: 'Halo, saya',
  name: 'Raiga',
  title: 'Web & Product Builder · Frontend Developer · UI/UX',
  description:
    'Saya merancang dan membangun aplikasi web yang bersih, responsif, dan mudah digunakan—menggabungkan pengembangan frontend dengan React, perancangan UI/UX, serta pengembangan backend menggunakan Python.',
  email: 'email@anda.com',
  github_url: 'https://github.com',
  linkedin_url: '',
  cv_url: '',
  availability_status: 'Tersedia untuk Kolaborasi',
  photo_url: '',
  footer_heading: 'Tertarik untuk Berkolaborasi?',
  footer_text: 'Saya saat ini terbuka untuk peluang baru dan kolaborasi proyek web maupun desain antarmuka.',
  skills_json: JSON.stringify([
    { name: 'React', desc: 'Frontend UI & Komponen Interaktif' },
    { name: 'Python', desc: 'Backend Logic & FastAPI' },
    { name: 'Tailwind CSS', desc: 'Sistem Desain & Responsive Styling' },
    { name: 'UI/UX Design', desc: 'Alur Pengguna & Antarmuka' }
  ])
};

export const realCapabilities = [
  {
    title: 'Web Development',
    summary:
      'Membangun antarmuka web modern dan responsif menggunakan React dan Tailwind CSS, terintegrasi dengan layanan backend Python (FastAPI) serta database SQLite/PostgreSQL.',
    items: ['React & Vite', 'JavaScript (ES6+)', 'Tailwind CSS', 'Python & FastAPI', 'REST API Integration']
  },
  {
    title: 'UI/UX Design',
    summary:
      'Merancang alur pengguna yang terstruktur, hierarki visual yang jelas, serta antarmuka yang nyaman digunakan pada perangkat desktop maupun mobile.',
    items: ['Wireframing & User Flow', 'Visual Hierarchy', 'Responsive Layouting', 'Interactive Prototyping']
  },
  {
    title: 'Graphic & Visual Direction',
    summary:
      'Menyusun identitas visual, tipografi, dan tata letak digital yang konsisten agar produk memiliki karakter yang rapi dan mudah dikenali.',
    items: ['Visual Identity', 'Typography & Layout', 'Digital Assets', 'Brand Consistency']
  }
];

export const defaultProjects = [
  {
    id: 1,
    slug: 'sistem-kasir-warung-makan',
    title: 'Sistem Kasir Warung Makan',
    description:
      'Aplikasi Point of Sale (POS) sederhana untuk warung makan. Dilengkapi fitur manajemen meja, pencatatan pesanan real-time, dan laporan penjualan harian.',
    tags: 'React,Python,SQLite',
    demo_link: '/demo/warung-makan',
    github_link: '#',
    image_url: '/images/warung.jpg',
    implemented_features: [
      'Pemilihan meja aktif secara dinamis (Meja 01–08 dan opsi Bungkus / Takeaway)',
      'Filter kategori menu (Semua Menu, Makanan Utama, Minuman, Lauk Pauk, Pelengkap) serta pencarian menu',
      'Keranjang belanja real-time dengan penyesuaian kuantitas serta perhitungan subtotal dan pajak 10%',
      'Simulasi proses pembayaran dan pencetakan struk pesanan'
    ]
  },
  {
    id: 2,
    slug: 'cafe-inventory-loyalty',
    title: 'Cafe Inventory & Loyalty',
    description:
      'Platform manajemen stok bahan baku cafe terintegrasi dengan sistem poin pelanggan (Loyalty Program). Antarmuka modern dengan mode gelap.',
    tags: 'React,FastAPI,Tailwind',
    demo_link: '/demo/cafe',
    github_link: '#',
    image_url: '/images/cafe.jpg',
    implemented_features: [
      'Dashboard pemantauan stok dengan navigasi sidebar (Dashboard, Inventory, Suppliers, Reports, Orders, Settings)',
      'Pengaturan Low Stock Alert Threshold (10%–100%) yang menghitung status SAFE, WARNING, dan CRITICAL secara dinamis',
      'Pencarian item berdasarkan nama atau kode SKU serta aksi restock cepat langsung dari tabel'
    ]
  },
  {
    id: 3,
    slug: 'laundry-tracker-apps',
    title: 'Laundry Tracker Apps',
    description:
      'Sistem pelacakan status cucian pelanggan berbasis web. Pelanggan dapat mengecek status pakaian mereka melalui resi digital.',
    tags: 'React,Python,PostgreSQL',
    demo_link: '/demo/laundry',
    github_link: '#',
    image_url: '/images/laundry.jpg',
    implemented_features: [
      'Antarmuka terstruktur dalam bingkai browser desktop dengan navigasi Dashboard, Tracks, History, dan Settings',
      'Pencarian dan pelacakan status pesanan menggunakan nomor resi digital (contoh: LR-789012, LR-112233)',
      'Lini masa tahapan pengerjaan cucian mulai dari Received, Washing, Ironing, hingga Done'
    ]
  },
  {
    id: 4,
    slug: 'klis-hotel-bali',
    title: "Kli's Hotel Bali — Boutique Art Hotel",
    description:
      'Website hotel butik modern bernuansa seni di Seminyak, Bali. Dilengkapi widget reservasi interaktif, kode promo, etalase kamar & suite, menu restoran, filter atraksi lokal, dan galeri lightbox.',
    tags: 'HTML5,Tailwind CSS,JavaScript,UI/UX',
    demo_link: '/demo/klis-hotel',
    github_link: '#',
    image_url: '/images/klis-hotel.jpg',
    implemented_features: [
      'Widget reservasi horizontal interaktif (Check-In/Check-Out, pemilih jumlah tamu & kamar, serta kalkulasi kode promo seperti KLISART15)',
      'Etalase Rooms & Suites (Superior Art Room, Deluxe Art Suite, Executive Sanctuary Suite, Signature Pavilion) dengan modal detail kamar',
      'Kala Artisan Bistro dengan modal menu lengkap dan filter kategori atraksi lokal (Pantai, Seni & Budaya, Kuliner)',
      'Masonry gallery grid dengan lightbox interaktif serta slider ulasan tamu'
    ]
  }
];

export function enrichProject(proj) {
  const matched = defaultProjects.find(
    (d) =>
      d.demo_link === proj.demo_link ||
      d.title.toLowerCase() === (proj.title || '').toLowerCase()
  );

  return {
    ...proj,
    slug: proj.slug || matched?.slug || `project-${proj.id}`,
    implemented_features: proj.implemented_features || matched?.implemented_features || []
  };
}
