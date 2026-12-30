/* Navigasi, tombol, dan formulir */
{
  const $ = s => document.querySelector(s), main = $('#main'), box = $('#box');
  let waktu;
  const toast = t => { $('#toast').textContent = t; clearTimeout(waktu); waktu = setTimeout(() => { $('#toast').textContent = ''; }, 3500); };
  const rute = () => location.hash.slice(1) || 'beranda';

  /* tema: pilihan pengunjung, atau ikut pengaturan perangkat bila belum memilih */
  const sistem = matchMedia('(prefers-color-scheme: dark)');
  const gelap = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : sistem.matches; };
  const IKON = {
    bulan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="currentColor"/></svg>',
    matahari: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  function kerangka(h) {
    const awal = h.split('-')[0], aktif = awal === 'chapter' || awal === 'member' ? 'regional' : awal;
    $('#top').innerHTML = `<div class="bar"><a class="logo" href="#beranda">${LOGO}<span>${SITE.nama}<small>HAI</small></span></a><nav id="nav" aria-label="Menu utama">${MENU.map(([k, t]) => `<a href="#${k}"${aktif === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>${Store.admin ? '<a class="btn main" href="#admin">Admin</a>' : ''}<button id="tema" data-act="tema" aria-label="${gelap() ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}" title="${gelap() ? 'Mode terang' : 'Mode gelap'}">${gelap() ? IKON.matahari : IKON.bulan}</button><button id="burger" data-act="menu" aria-expanded="false" aria-controls="nav">Menu</button></div>`;
    $('#foot').innerHTML = `<div class="band"><div class="two"><div><img class="lambang" src="img/logo.png" alt="Logo ${SITE.nama}"><p>${SITE.alamat}</p><p>${SITE.email}</p></div><div>${MENU.slice(1).map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}</div><div>${SITE.sosmed.map(([n, u]) => u ? luar(u, n) : `<span class="nanti">${n}, tautan menyusul</span>`).join('')}<a href="#admin">Masuk admin</a></div></div><p class="small">© ${new Date().getFullYear()} ${SITE.nama}. Situs komunitas, bukan situs resmi PT Astra Honda Motor.</p></div>`;
  }

  function tampil(pindah) {
    const h = rute(), i = h.indexOf('-'), awal = i < 0 ? h : h.slice(0, i), id = i < 0 ? '' : h.slice(i + 1), kunci = id ? awal + 'Detail' : awal;
    const ada = Object.hasOwn(Pages, kunci) && (id || !kunci.endsWith('Detail'));
    kerangka(h); main.innerHTML = ada ? Pages[kunci](id) : Pages.hilang();
    const j = main.querySelector('h1')?.textContent; document.title = h === 'beranda' || !j ? SITE.nama : `${j} | ${SITE.nama}`;
    if (pindah) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }

  async function kecilkan(berkas) {
    if (!berkas?.size) return '';
    if (!berkas.type.startsWith('image/')) throw Error('Pilih berkas gambar.');
    const url = URL.createObjectURL(berkas), img = new Image();
    try {
      img.src = url; await img.decode().catch(() => { throw Error('Gambar tidak bisa dibaca. Coba JPG atau PNG.'); });
      const s = Math.min(1, 1100 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .7);
    } finally { URL.revokeObjectURL(url); }
  }

  const fokus = (d, v) => [...document.querySelectorAll('#main button')].find(x => x.dataset[d] === v)?.focus({ preventScroll: true });
  function bukaFoto(id, i) {
    const n = Store.news().find(x => x.id === id), f = Store.fotos(n), k = (i + f.length) % f.length;
    box.dataset.id = id; box.dataset.n = k;
    box.innerHTML = `<img src="${esc(f[k])}" alt="${esc(n.judul)}, foto ${k + 1}"><div class="in"><div>${esc(n.judul)}<br><span class="mute">Foto ${k + 1} dari ${f.length}</span></div>${f.length > 1 ? '<button data-act="geser" data-n="-1">Sebelumnya</button><button data-act="geser" data-n="1">Berikutnya</button>' : ''}<button data-act="tutup">Tutup</button></div>`;
    if (!box.open) box.showModal();
  }
  const geser = n => { bukaFoto(box.dataset.id, +box.dataset.n + n); box.querySelector(`button[data-n="${n}"]`)?.focus(); };
  const aksi = {
    foto: b => bukaFoto(b.dataset.id, +b.dataset.n), geser: b => geser(+b.dataset.n), tutup: () => box.close(),
    ubahberita(b) { kerja.tab = 'berita'; kerja.berita = b.dataset.id; location.hash = 'admin'; },
    sampul(b) { Store.aturFoto(b.dataset.id, f => [f.splice(+b.dataset.n, 1)[0], ...f]); tampil(); toast('Sampul diganti.'); },
    hapusfoto(b) { Store.aturFoto(b.dataset.id, f => f.filter((_, i) => i !== +b.dataset.n)); tampil(); toast('Foto dihapus.'); },
    tema() {
      const t = gelap() ? 'light' : 'dark'; document.documentElement.dataset.theme = t;
      try { localStorage.setItem('hai-tema', t); } catch (e) { /* tetap berlaku sampai halaman ditutup */ }
      kerangka(rute()); $('#tema').focus();
    },
    menu(b) { b.setAttribute('aria-expanded', $('#nav').classList.toggle('open')); },
    saring(b) { const { grup, v } = b.dataset; saring[grup] = v; tampil(); fokus('v', v); },
    bulan(b) { const [y, m] = saring.bulan.split('-').map(Number), d = new Date(y, m - 1 + +b.dataset.n, 1), n = b.dataset.n; saring.bulan = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; tampil(); fokus('n', n); },
    masuk() { Store.masuk(); tampil(true); }, keluar() { Store.keluar(); location.hash = 'beranda'; },
    tab(b) { const v = kerja.tab = b.dataset.v; tampil(); fokus('v', v); },
    ubahchapter(b) { kerja.tab = 'chapter'; kerja.chapter = b.dataset.id; location.hash = 'admin'; },
    hapuschapter(b) { Store.hapusChapter(b.dataset.id); kerja.chapter = ''; tampil(); toast('Chapter dihapus.'); },
    hapusmember(b) { Store.hapusMember(b.dataset.id, b.dataset.no); tampil(); },
    hapusberita(b) { Store.hapusBerita(b.dataset.id); kerja.berita = ''; tampil(); toast('Berita dihapus.'); },
    hapusagenda(b) { Store.hapusAgenda(b.dataset.id); tampil(); toast('Agenda dihapus.'); }
  };
  const kirim = {
    chapter(d, f) { kerja.chapter = Store.simpanChapter({ ...d, id: f.dataset.id }); tampil(); toast('Chapter disimpan.'); },
    member(d, f) { const r = Store.imporMember(f.dataset.id, d.teks, !!d.ganti); kerja.chapter = f.dataset.id; tampil(); toast(`${r.masuk} anggota masuk${r.lewat ? `, ${r.lewat} baris dilewati` : ''}.`); },
    async berita(d, f) {
      const baru = []; for (const b of $('#nw-foto').files) baru.push(await kecilkan(b));
      kerja.berita = Store.simpanBerita({ id: f.dataset.id, baru, judul: d.judul.trim(), tanggal: d.tanggal, tempat: d.tempat.trim(), jenis: d.jenis, isi: d.isi.trim() });
      tampil(); toast(baru.length ? `Tersimpan dengan ${baru.length} foto baru.` : 'Tersimpan.');
    },
    agenda(d) { Store.simpanAgenda({ judul: d.judul.trim(), tanggal: d.tanggal, tempat: d.tempat.trim(), jenis: d.jenis }); tampil(); toast('Agenda disimpan.'); },
    pusdatin(d) { Store.simpanPusdatin(d.teks); tampil(); toast('Bidang Pusdatin disimpan.'); }
  };

  document.addEventListener('keydown', e => { if (box.open && /^Arrow(Left|Right)$/.test(e.key)) geser(e.key === 'ArrowLeft' ? -1 : 1); });
  document.addEventListener('click', e => {
    if (e.target === box) box.close();
    if (e.target.closest('.skip')) { e.preventDefault(); main.focus(); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.yakin && !b.dataset.siap) { // tombol hapus perlu dua kali tekan
      const asli = b.textContent; b.dataset.siap = 1; b.textContent = b.dataset.yakin;
      setTimeout(() => { delete b.dataset.siap; b.textContent = asli; }, 4000); return;
    }
    try { aksi[b.dataset.act]?.(b); } catch (x) { toast(x.message); }
  });
  document.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, err = f.querySelector('.err'), btn = f.querySelector('button.main');
    err.textContent = ''; btn.disabled = true;
    try { await kirim[f.dataset.form](Object.fromEntries(new FormData(f)), f); } catch (x) { err.textContent = x.message; }
    btn.disabled = false;
  });
  document.addEventListener('input', e => {
    const k = { cari: 'cari', carimember: 'member' }[e.target.id]; if (!k) return;
    const p = e.target.selectionStart, i = e.target.id; saring[k] = e.target.value; tampil(); const c = $('#' + i); c.focus({ preventScroll: true }); c.setSelectionRange(p, p);
  });
  document.addEventListener('change', e => { if (e.target.id === 'pilihberita') { kerja.berita = e.target.value; tampil(); $('#pilihberita').focus(); } if (e.target.id === 'pilihchapter') { kerja.chapter = e.target.value; tampil(); $('#pilihchapter').focus(); } });
  sistem.addEventListener('change', () => kerangka(rute()));
  addEventListener('hashchange', () => { if (box.open) box.close(); saring.member = ''; tampil(true); });
  tampil();
}
