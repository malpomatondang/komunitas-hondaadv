/* Isi awal situs HAI. Setelah server siap, isi ini pindah ke database.
   Yang bernilai '' akan tampil sebagai "belum diisi", bukan ditebak. */
const SITE = {
  nama: 'Honda ADV Indonesia',
  slogan: 'Together We Can',
  berdiri: '2019-09-09',
  chapter: '±113', member: '±3.050',
  email: 'hondaadvindo@gmail.com',
  alamat: 'Andara 78, Jl. Margasatwa No. 78 RT 002 RW 003, Pondok Labu, Cilandak, Jakarta Selatan 12450',
  sosmed: [['Instagram', 'https://www.instagram.com/honda.adv.indonesia/'], ['YouTube', ''], ['TikTok', ''], ['Twitter', '']]
};

const MENU = [['beranda', 'Beranda'], ['profil', 'Profil'], ['pengurus', 'Pengurus'], ['regional', 'Regional'], ['berita', 'Berita'], ['kalender', 'Kalender'], ['gabung', 'Gabung']];

/* jumlah = angka di poster "Member of HAI". label = letak tulisan di peta, titik = ujung garisnya. */
const REGIONAL = [
  { id: 'sumbagut', nama: 'Sumbagut', panjang: 'Sumatera Bagian Utara', jumlah: 11, humas: 'Ibnu Haris W., S.T.', kotak: 'Sumatera', warna: '#e1141c', label: [150, 42], titik: [120, 95], prov: ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau'] },
  { id: 'sumbagsel', nama: 'Sumbagsel', panjang: 'Sumatera Bagian Selatan', jumlah: 8, humas: 'Deliansyah Pasayu, S.T., M.T.', kotak: 'Sumatera', warna: '#9c0f15', label: [18, 250], titik: [190, 196], prov: ['Jambi', 'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Bengkulu', 'Lampung'] },
  { id: 'batavia', nama: 'Batavia', panjang: 'Jakarta dan sekitarnya', jumlah: 5, humas: 'Sonny Kurnia', kotak: 'Jawa', warna: '#ff666c', label: [258, 214], titik: [246, 252], prov: ['DKI Jakarta', 'Banten'] },
  { id: 'jabar', nama: 'Jabar', panjang: 'Jawa Barat', jumlah: 17, humas: 'Mizwar Risna Hanafiah', kotak: 'Jawa', warna: '#e1141c', label: [150, 326], titik: [260, 268], prov: ['Jawa Barat'] },
  { id: 'jateng-diy', nama: 'Jateng & DIY', panjang: 'Jawa Tengah dan DI Yogyakarta', jumlah: 21, humas: 'Riyan Sholichah', kotak: 'Jawa', warna: '#9c0f15', label: [232, 356], titik: [310, 272], prov: ['Jawa Tengah', 'DI Yogyakarta'] },
  { id: 'jatim', nama: 'Jatim', panjang: 'Jawa Timur', jumlah: 19, humas: 'Wajdi, S.T.', kotak: 'Jawa', warna: '#e1141c', label: [356, 340], titik: [362, 282], prov: ['Jawa Timur'] },
  { id: 'bali-nusra', nama: 'Bali Nusra', panjang: 'Bali dan Nusa Tenggara', jumlah: 5, humas: 'Febria Prasetyo Wibowo', kotak: 'Bali dan Nusa Tenggara', warna: '#9c0f15', label: [440, 356], titik: [470, 303], prov: ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'] },
  { id: 'borneo', nama: 'Borneo', panjang: 'Kalimantan', jumlah: 8, humas: 'Rizal', kotak: 'Kalimantan', warna: '#c2121a', label: [300, 30], titik: [385, 120], prov: ['Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur dan Utara'] },
  { id: 'sulutenggo', nama: 'Sulutenggo', panjang: 'Sulawesi Utara, Tengah, dan Gorontalo', jumlah: 5, humas: 'Billy Najoan', kotak: 'Sulawesi', warna: '#9c0f15', label: [505, 62], titik: [545, 118], prov: ['Sulawesi Utara', 'Sulawesi Tengah', 'Gorontalo'] },
  { id: 'sultrabas', nama: 'Sultrabas', panjang: 'Sulawesi Tenggara, Selatan, dan Barat', jumlah: 19, humas: 'Rommy Fransye Mongdong', kotak: 'Sulawesi', warna: '#e1141c', label: [548, 262], titik: [512, 205], prov: ['Sulawesi Selatan', 'Sulawesi Barat', 'Sulawesi Tenggara'] },
  { id: 'papua-maluku', nama: 'Papua Maluku', panjang: 'Papua dan Maluku', jumlah: 5, humas: 'Christina Ayemi SM', kotak: 'Maluku dan Papua', warna: '#c2121a', label: [760, 84], titik: [850, 180], prov: ['Maluku', 'Maluku Utara', 'Papua Barat dan Barat Daya', 'Papua dan pemekarannya'] }
];

/* Nama chapter diambil dari pemberitaan. Data yang belum ada menunggu pengurus chapter.
   [id, nama, regional, lintang, bujur, tambahan] */
const CHAPTERS = [
  ['pekanbaru', 'Pekanbaru', 'sumbagut', .53, 101.45, { sejarah: 'HAI Pekanbaru merayakan hari jadi pertamanya pada Desember 2021 di Pulau Kasiok, Kampar. Pada Juli 2025, Pekanbaru menjadi tuan rumah Jambore dan Musyawarah Regional Sumbagut.' }],
  ['aceh', 'Aceh', 'sumbagut', 5.55, 95.32], ['medan', 'Medan', 'sumbagut', 3.59, 98.67], ['deli-serdang', 'Deli Serdang', 'sumbagut', 3.3, 98.9], ['siantar', 'Siantar', 'sumbagut', 2.96, 99.06],
  ['padang', 'Padang', 'sumbagut', -.95, 100.35], ['bukittinggi', 'Bukittinggi', 'sumbagut', -.305, 100.37], ['padang-pariaman', 'Padang Pariaman', 'sumbagut', -.6, 100.2], ['payakumbuh', 'Payakumbuh', 'sumbagut', -.22, 100.63],
  ['dumai', 'Dumai', 'sumbagut', 1.67, 101.45], ['batam', 'Batam', 'sumbagut', 1.1, 104.03],
  ['palembang', 'Palembang', 'sumbagsel', -2.99, 104.76, { berdiri: '2019-12-14', sejarah: 'HAI Palembang berdiri pada 14 Desember 2019 sebagai wadah pemilik Honda ADV di Palembang dan sekitarnya.' }],
  ['lampung', 'Lampung', 'sumbagsel', -5.43, 105.26, { berdiri: '2020-02-15', sejarah: 'HAI Lampung dideklarasikan pada 15 Februari 2020 di Bandar Lampung, dihadiri pengurus pusat dan chapter dari luar kota.' }],
  ['bengkulu', 'Bengkulu', 'sumbagsel', -3.8, 102.26],
  ['jakarta-selatan', 'Jakarta Selatan', 'batavia', -6.29, 106.8], ['jakarta-barat', 'Jakarta Barat', 'batavia', -6.16, 106.74], ['jakarta-utara', 'Jakarta Utara', 'batavia', -6.12, 106.88],
  ['jakarta-timur', 'Jakarta Timur', 'batavia', -6.24, 106.93, { berdiri: '2020-06-13', sejarah: 'HAI Jakarta Timur mulai terbentuk pada 27 Maret 2020 dan dideklarasikan pada 13 Juni 2020 di Rawamangun.' }],
  ['purwakarta', 'Purwakarta', 'jabar', -6.55, 107.44, { sejarah: 'HAI Purwakarta menjadi tuan rumah Musyawarah Daerah ke-3 HAI Regional Jabar pada 2024, bersamaan dengan hari jadinya yang kelima.' }],
  ['kuningan', 'Kuningan', 'jabar', -6.98, 108.48, { sejarah: 'HAI Kuningan, dikenal juga sebagai HAIKU, adalah tuan rumah Jambore Nasional ke-4 pada November 2025.' }],
  ['klaten', 'Klaten', 'jateng-diy', -7.7, 110.6, { sejarah: 'HAI Klaten adalah tuan rumah Jambore Nasional ke-3 pada September 2024.' }],
  ['solo', 'Solo', 'jateng-diy', -7.57, 110.82, { sejarah: 'HAI Solo menjadi tuan rumah jambore daerah pertama Regional Jateng & DIY pada 14 Maret 2020.' }],
  ['semarang', 'Semarang', 'jateng-diy', -6.99, 110.42, { sejarah: 'HAI Semarang menjadi tuan rumah jambore daerah kedua Regional Jateng & DIY pada Juli 2022.' }],
  ['yogyakarta', 'Yogyakarta', 'jateng-diy', -7.8, 110.37, { berdiri: '2019-10-25', sejarah: 'HAI Jogja dideklarasikan pada 25 Oktober 2019 di kawasan Malioboro, Yogyakarta.' }],
  ['magelang', 'Magelang', 'jateng-diy', -7.48, 110.22], ['jepara', 'Jepara', 'jateng-diy', -6.59, 110.67],
  ['surabaya', 'Surabaya', 'jatim', -7.26, 112.75, { ig: 'adv.hai.surabaya', sejarah: 'HAI Surabaya merayakan hari jadi ketujuh pada 19 Desember 2026.' }],
  ['malang-raya', 'Malang Raya', 'jatim', -7.98, 112.63, { sejarah: 'HAI Malang Raya merayakan hari jadi keenam pada September 2025 di Pantai Modangan, dihadiri chapter dari Jawa, Bali, dan Nusa Tenggara.' }],
  ['badung', 'Badung', 'bali-nusra', -8.6, 115.17, { ig: 'haibadungchapter', tiktok: 'haibadungchapter' }],
  ['sorong', 'Sorong', 'papua-maluku', -.88, 131.26, { sejarah: 'HAI Sorong merayakan hari jadi kelima pada 7 Juni 2026 dengan tema "Back to Basic".' }],
  ['manokwari', 'Manokwari', 'papua-maluku', -.86, 134.06], ['timika', 'Timika', 'papua-maluku', -4.55, 136.89], ['jayapura', 'Jayapura', 'papua-maluku', -2.53, 140.7]
].map(([id, nama, regional, lat, lon, x]) => ({ id, nama, regional, xy: PETA.titik(lat, lon), berdiri: '', ketua: '', kontak: '', jumlah: '', sejarah: '', ig: '', tiktok: '', yt: '', ...x }));

/* Contoh tampilan untuk satu chapter. Publik hanya melihat nomor dan nama. */
const MEMBERS = { pekanbaru: Array.from({ length: 12 }, (_, i) => ({ no: 'CONTOH-' + String(i + 1).padStart(3, '0'), nama: 'Nama anggota ' + (i + 1) })) };

/* Sumber: Susunan Pengurus Nasional HAI periode 2024-2027 */
const PENGURUS = {
  periode: '2024–2027',
  ketum: 'Ali Abel, S.IP., M.I.Kom.',
  penasehat: ['M. Firmansyah', 'Irwan Chaniago', 'Dedi Suryadi', 'Roy Hidayat', 'Sofyan, S.H.'],
  pusdatin: [],
  inti: [['Sekretaris', 'Herwin Fabil'], ['Wakil Sekretaris', 'Fadhlan Harno Prayogi, S.T., S.IP.'], ['Bendahara', 'Anggoro, S.T.'], ['Wakil Bendahara', 'Ahmad Mujahid']],
  waketum: [
    { jabatan: 'Wakil Ketua Umum I', nama: 'Denny Arifin', bidang: [
      ['Tatib dan Keanggotaan', [['Taufan Sofiandi', 'Koordinator'], ['Erwin Silitonga', 'Tatib'], ['Iwan Yulianto', 'Keanggotaan'], ['Septian Tri Saputro, S.H.', 'Advokasi']]],
      ['Usaha Kreatif', [['Ir. Herry Rasyidin Harahap', 'Koordinator'], ['Roy Ardian', 'Produksi'], ['Bangun Saputro', 'Produksi'], ['Danu Aji Prasetyanto', 'Data Collect'], ['Khelik Irawan Sudibyo', 'Sponsorship']]],
      ['Sosial Kemasyarakatan', [['Padiyana, S.H.I.', 'Koordinator'], ['Muhamad Irfan', 'SSR'], ['Asep Pribadi Nugraha', 'Penggalangan']]],
      ['Hubungan Eksternal Kelembagaan', [['Ismail Maink', ''], ['Dedi Darmawan', '']]]] },
    { jabatan: 'Wakil Ketua Umum II', nama: 'Aditya Dewangga Saputra', bidang: [
      ['Humas', [['Satria Aditya Putra', 'Koordinator'], ...REGIONAL.map(r => [r.humas, r.nama])]],
      ['Kegiatan', [['Heni Kurnianingsih', 'Koordinator'], ['Harsono', 'Touring'], ['Redy Agustiansyah', 'Touring'], ['Nur Manfaat', 'Event'], ['Alam Akbar Sonahadi', 'Event'], ['Dina Romaya', 'LB'], ['Ema Ramadina', 'LB']]],
      ['Media Kreatif dan Publikasi', [['M. Fachrizal Fadillah', 'Koordinator'], ['Darmawan Rosadi', 'Desain Grafis'], ['Alvian Dion', 'Publikasi'], ['Abdul Rahman Hamada', 'Dokumentasi']]]] }
  ]
};

/* utama: true berarti tampil di beranda. Berita baru dari admin ikut tampil paling depan. */
const NEWS = [
  { id: 'anniversary-surabaya-7', utama: true, judul: 'HAI Surabaya rayakan hari jadi ketujuh', tanggal: '2026-12-19', tempat: 'Surabaya', jenis: 'Chapter', art: 'malam', isi: 'Perayaan di kawasan MERR ini dihadiri Ketua Umum Ali Abel, pengurus nasional, dan chapter dari berbagai daerah. HAI Badung membawa pulang predikat rombongan terbanyak.', sumber: 'https://radarbali.jawapos.com/ekonomi/2612290017/touring-lintas-pulau-hai-badung-chapter-buktikan-soliditas-komunitas-honda' },
  { id: 'jelajah-misteri-kampar', judul: 'Pekanbaru jelajahi jalur sejarah Kampar', tanggal: '2026-09-19', tempat: 'Kampar, Riau', jenis: 'Chapter', art: 'danau', isi: 'HAI Pekanbaru ikut ADV 160 Jelajah Misteri pada 19–20 September bersama dua komunitas lain. Sebanyak 64 peserta menyusuri jalur wisata dan sejarah di Kampar.', sumber: 'https://www.riau1.com/berita/riau/adv-160-satukan-komunitas-honda-dalam-petualangan-dan-jelajah-sejarah-di-kampar' },
  { id: 'anniversary-sorong-5', judul: 'Lima tahun HAI Sorong', tanggal: '2026-06-07', tempat: 'Sorong', jenis: 'Chapter', art: 'pantai', isi: 'Mengusung tema "Back to Basic", HAI Sorong menandai lima tahun perjalanannya dengan potong tumpeng bersama anggota.', sumber: 'https://papuasatu.com/ekbis/dihadiri-astra-motor-papua-anniversary-ke-5-honda-adv-indonesia-semarak/' },
  { id: 'jamnas-4', utama: true, judul: 'Jambore Nasional ke-4 di Kuningan', tanggal: '2025-11-08', tempat: 'Kuningan, Jawa Barat', jenis: 'Nasional', art: 'gunung', isi: 'HAI Kuningan menjadi tuan rumah jambore bertema "Guyub, Sadulur, Sajalur". Anggota datang dari chapter di Aceh sampai Papua.', sumber: 'https://www.naikmotor.com/273249/jambore-nasional-ke-4-honda-adv-indonesia-sukses-digelar-di-kuningan-ribuan-motoris-guyub/' },
  { id: 'anniversary-malang-6', utama: true, judul: 'Hari jadi keenam HAI Malang Raya', tanggal: '2025-09-06', tempat: 'Pantai Modangan, Malang', jenis: 'Chapter', art: 'pantai', isi: 'Perayaan di area paralayang Pantai Modangan ini didatangi anggota dari Jawa Timur, Bali Nusra, Jawa Tengah, Jawa Barat, dan Batavia.', sumber: 'https://www.hondacommunityjatim.net/read/Event/42525-6th-Anniversary-HAI-Malang-Raya-Chapter-Dihadiri-HAI-Jatim-Dan-Luar-Jatim-Hingga-Ketua-Umum' },
  { id: 'jamreg-sumbagut-2025', utama: true, judul: 'Jamreg Sumbagut 2025 di Pekanbaru', tanggal: '2025-07-26', tempat: 'Pekanbaru', jenis: 'Regional', art: 'kota', isi: 'Jambore dan Musyawarah Regional Sumbagut berlangsung dua hari, 26–27 Juli, di Pekanbaru, dan diikuti chapter dari Aceh sampai Batam.', sumber: 'https://www.parasriau.com/2025/07/jambore-dan-musyawarah-hai-regional.html' },
  { id: 'jamnas-3', utama: true, judul: 'Jambore Nasional ke-3 di Klaten', tanggal: '2024-09-14', tempat: 'Klaten, Jawa Tengah', jenis: 'Nasional', art: 'danau', isi: 'Lebih dari 500 bikers dari 82 chapter berkumpul di Bukit Sidoguro, sekaligus merayakan ulang tahun kelima HAI.', sumber: 'https://otomotif.espos.id/ratusan-bikers-ikuti-jambore-nasional-ke-iii-honda-adv-indonesia-di-klaten-2003977' },
  { id: 'jamda-jateng-diy-2', utama: true, judul: 'Jambore daerah kedua Jateng & DIY', tanggal: '2022-07-23', tempat: 'Gunungpati, Semarang', jenis: 'Regional', art: 'gunung', isi: 'HAI Semarang menjadi tuan rumah pada 23–24 Juli. Anggota dari Jawa Timur, Jawa Barat, Lampung, dan Palembang ikut hadir.', sumber: 'https://metrosemarang.com/2022/07/28/ek-view-agroedupark-gunungpati-semarang-jadi-tempat-jamda-kedua-honda-adv-indonesia-jateng-diy/' }
];

/* Agenda tambahan. Hari jadi dan tanggal berita masuk kalender secara otomatis. */
const AGENDA = [
  ['hbd-sumatera', 'Honda Bikers Day Regional Sumatera', '2026-09-26', 'Lapangan PKOR Way Halim, Lampung', 'Honda'],
  ['hbd-kalimantan', 'Honda Bikers Day Regional Kalimantan', '2026-10-03', 'GOR Sempaja, Samarinda', 'Honda'],
  ['hbd-sulawesi', 'Honda Bikers Day Regional Sulawesi', '2026-10-17', 'Pantai Akkarena, Makassar', 'Honda'],
  ['hbd-2026', 'Puncak Honda Bikers Day 2026', '2026-10-24', 'Lapangan Panglima Jenderal Sudirman, Ambarawa', 'Honda']
].map(([id, judul, tanggal, tempat, jenis]) => ({ id, judul, tanggal, tempat, jenis }));

const SEJARAH = [
  ['2019', 'Berdiri di Jakarta', 'Percakapan di grup WhatsApp pemilik Honda ADV berujung pada kesepakatan membentuk HAI, 9 September 2019.'],
  ['2020', 'Munas dan jambore daerah pertama', 'Musyawarah nasional pertama digelar di Bogor. Regional Jateng & DIY mengadakan jambore daerah pertamanya di Karanganyar.'],
  ['2022', 'Jambore Nasional pertama', 'Berlangsung di Coban Talun, Batu, pada 24–25 September.'],
  ['2024', 'Jambore Nasional ke-3', 'Klaten menjadi tuan rumah bagi lebih dari 500 bikers dari 82 chapter.'],
  ['2025', 'Jambore Nasional ke-4', 'Digelar di Kuningan. Saat itu HAI tercatat memiliki 103 chapter di 11 regional.']
];
/* Draf, menunggu persetujuan pengurus */
const LANGKAH = [
  ['Cari chapter terdekat', 'Buka peta regional, lalu pilih chapter di kotamu.'], ['Hubungi pengurusnya', 'Pakai kontak atau media sosial di halaman chapter.'],
  ['Datang ke kopdar', 'Kenalan dengan anggota dan pahami aturan komunitas.'], ['Lengkapi pendaftaran', 'Isi data dan syarat yang diminta pengurus chapter.'],
  ['Terima nomor anggota', 'Namamu masuk ke daftar anggota chapter.']
];
