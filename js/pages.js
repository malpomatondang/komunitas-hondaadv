/* Halaman publik. Setiap fungsi mengembalikan HTML. */
const saring = { berita: 'Semua', kalender: 'Semua', cari: '', member: '', bulan: hariIni().slice(0, 7) };
const chips = (grup, isi) => `<div class="chips" role="group" aria-label="Saring">${['Semua', ...isi].map(x => `<button data-act="saring" data-grup="${grup}" data-v="${x}" aria-pressed="${saring[grup] === x}">${x}</button>`).join('')}</div>`;
const isian = (id, label, attr = '', v = '') => `<label for="${id}">${label}<input id="${id}" name="${id.split('-').pop()}" value="${esc(v)}" ${attr}></label>`;
const pilihan = (id, label, isi, v) => `<label for="${id}">${label}<select id="${id}" name="${id.split('-').pop()}">${isi.map(x => { const [k, t] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`; }).join('')}</select></label>`;
const luar = (url, teks) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(teks)}</a>`;
const KOSONG = '<span class="mute">Belum diisi</span>';
const reg = id => REGIONAL.find(r => r.id === id);

const kartuBerita = n => `<a class="card" href="#berita-${esc(n.id)}">${gambar(n)}<div class="in"><h3>${esc(n.judul)}</h3><p class="mute">${tgl(n.tanggal)}, ${esc(n.tempat)}</p></div></a>`;
const barisAgenda = a => `<li><div><h3>${a.tujuan ? `<a href="#${esc(a.tujuan)}">${esc(a.judul)}</a>` : esc(a.judul)}</h3><span class="mute">${tgl(a.tanggal)}, ${esc(a.tempat)}</span></div><span class="tanda ${a.jenis === 'Honda' ? 'h' : ''}">${esc(a.jenis)}</span>${a.tanggal >= hariIni() ? luar(kalenderGoogle(a), 'Simpan ke Google Calendar') : ''}</li>`;
function kalenderGoogle(a) {
  const f = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join(''), d = lokal(a.tanggal), b = new Date(d); b.setDate(b.getDate() + 1);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(a.judul)}&dates=${f(d)}/${f(b)}&location=${encodeURIComponent(a.tempat)}`;
}
function agendaDekat(n) { const y = +hariIni().slice(0, 4); return [...Store.agenda(y), ...Store.agenda(y + 1)].filter(a => a.tanggal >= hariIni()).slice(0, n); }

/* Peta nasional: klik provinsi mana pun untuk membuka regionalnya */
function petaNasional() {
  return `<svg class="nasional" viewBox="0 0 942 372" role="group" aria-label="Peta regional HAI">${REGIONAL.map(r => `<a href="#regional-${r.id}" aria-label="HAI ${esc(r.nama)}, ${r.jumlah} chapter"><title>HAI ${esc(r.nama)}</title>${PETA.provinsi.filter(p => r.prov.includes(p.nama)).map(p => `<path d="${p.d}" style="--w:${r.warna}"/>`).join('')}<g class="lab"><path class="garis" d="M${r.titik.join(' ')}L${r.label[0] + 6} ${r.label[1] + (r.label[1] > r.titik[1] ? -13 : 6)}"/><circle cx="${r.titik[0]}" cy="${r.titik[1]}" r="3.5"/><text x="${r.label[0]}" y="${r.label[1]}">${esc(r.nama)} <tspan>${r.jumlah}</tspan></text></g></a>`).join('')}</svg>`;
}
/* Peta satu regional dengan titik chapter */
function petaRegional(r, aktif) {
  const [x, y, w, h] = PETA.kotak[r.kotak], k = w * .008, pulau = PETA.provinsi.filter(p => p.pulau === r.kotak);
  return `<svg viewBox="${x} ${y} ${w} ${h}" role="group" aria-label="Peta chapter HAI ${esc(r.nama)}">${pulau.map(p => `<path class="${r.prov.includes(p.nama) ? 'ada' : ''}" d="${p.d}"><title>${p.nama}</title></path>`).join('')}${Store.chapters(r.id).filter(c => c.xy).map(c => `<a href="#chapter-${esc(c.id)}" aria-label="HAI ${esc(c.nama)}"><title>HAI ${esc(c.nama)}</title><circle cx="${c.xy[0]}" cy="${c.xy[1]}" r="${k * 2.4}" fill="transparent"/><circle class="pin${aktif === c.id ? ' kini' : ''}" cx="${c.xy[0]}" cy="${c.xy[1]}" r="${aktif === c.id ? k * 1.7 : k}"/></a>`).join('')}</svg>`;
}
const jejak = (...l) => `<p class="jejak">${l.map(([u, t]) => u ? `<a href="#${u}">${esc(t)}</a>` : esc(t)).join(' / ')}</p>`;
const orang = (n, j) => `<li><span>${esc(n)}</span>${j ? `<span class="mute">${esc(j)}</span>` : ''}</li>`;

const Pages = {
  beranda() {
    const a = agendaDekat(3);
    return `<section class="hero">${scene('gunung', 'hero')}<div><h1>${SITE.slogan}</h1><p>Honda ADV Indonesia (HAI), rumah bagi pemilik Honda ADV dari Aceh sampai Papua sejak 2019.</p><div class="row"><a class="btn main" href="#gabung">Cara bergabung</a><a class="btn" href="#regional">Cari chapter</a></div></div></section>
<section class="band dark angka"><div><b>${REGIONAL.length}</b>regional</div><div><b>${SITE.chapter}</b>chapter</div><div><b>${SITE.member}</b>anggota</div></section>
<section class="band"><div class="head"><h2>Dokumentasi kegiatan</h2><a href="#berita">Semua berita</a></div><div class="grid">${Store.news().filter(n => n.utama).slice(0, 6).map(kartuBerita).join('')}</div><p class="sample">Ilustrasi dipakai sampai foto kegiatan diunggah.</p></section>
<section class="band soft two"><div><h2>Agenda terdekat</h2><p>Kegiatan HAI dan event Honda dalam satu kalender.</p><a class="btn main" href="#kalender">Buka kalender</a></div><ul class="list">${a.map(barisAgenda).join('') || '<li>Belum ada agenda.</li>'}</ul></section>
<section class="band dark"><div class="head"><h2>Temukan HAI di kotamu</h2><a href="#regional">Lihat semua regional</a></div>${petaNasional()}</section>`;
  },

  profil: () => `<section class="band two"><div><h1>Profil komunitas</h1><p>Honda ADV Indonesia, disingkat HAI, adalah komunitas pemilik dan pengguna Honda ADV. HAI membangun persatuan dan persaudaraan, baik sesama pengguna Honda ADV maupun dengan klub motor lain, serta ingin menjadi contoh berkendara yang aman.</p><div class="angka"><div><b>${REGIONAL.length}</b>regional</div><div><b>${SITE.chapter}</b>chapter</div><div><b>${SITE.member}</b>anggota</div></div></div><img class="lambang" src="img/logo.png" alt="Logo ${SITE.nama}"></section>
<section class="band soft"><h2>Sejarah</h2><ol class="road">${SEJARAH.map(([t, j, i]) => `<li><b>${t}. ${j}</b>${i}</li>`).join('')}</ol></section>
<section class="band two"><div class="ketum"><div class="muka" aria-hidden="true">AA</div><div><h2>${esc(PENGURUS.ketum)}</h2><p>Ketua Umum HAI periode ${PENGURUS.periode}</p><p class="mute">Foto dan riwayat singkat menyusul.</p><a class="btn main" href="#pengurus">Susunan pengurus</a></div></div><div><h2>Sekretariat</h2><p>${SITE.alamat}</p><p>${SITE.email}</p></div></section>`,

  pengurus() {
    const p = PENGURUS, pus = Store.pusdatin();
    const kotak = (j, isi, k = '') => `<div class="kotak ${k}"><h3>${esc(j)}</h3><ul>${isi}</ul></div>`;
    return `<section class="band"><h1>Pengurus Nasional</h1><p>Periode ${p.periode}</p><div class="puncak">${kotak('Bidang Pusdatin', pus.map(x => orang(...x)).join('') || '<li class="mute">Nama menyusul</li>', 'baru')}${kotak('Ketua Umum', orang(p.ketum), 'ketua')}${kotak('Penasehat', p.penasehat.map(n => orang(n)).join(''), 'nasihat')}</div>
<div class="inti">${p.inti.map(([j, n]) => kotak(j, orang(n))).join('')}</div></section>
${p.waketum.map((w, i) => `<section class="band${i ? '' : ' soft'}"><h2>${esc(w.nama)}</h2><p>${w.jabatan}, membawahi ${w.bidang.length} bidang</p><div class="bidang">${w.bidang.map(([b, l]) => kotak(b, l.map(x => orang(...x)).join(''))).join('')}</div></section>`).join('')}`;
  },

  regional() {
    const q = saring.cari.trim().toLowerCase(), l = q ? Store.chapters().filter(c => (c.nama + ' ' + reg(c.regional).nama + ' ' + reg(c.regional).panjang).toLowerCase().includes(q)) : [];
    return `<section class="band dark"><h1>Regional dan chapter</h1><p>Pilih wilayah di peta untuk melihat chapter di dalamnya.</p>${petaNasional()}</section>
<section class="band"><div style="max-width:440px;margin-bottom:24px"><label for="cari">Cari chapter<input id="cari" type="search" value="${esc(saring.cari)}" placeholder="Misalnya Pekanbaru"></label></div>
${q ? `<ul class="list">${l.map(c => `<li><div><h3><a href="#chapter-${esc(c.id)}">HAI ${esc(c.nama)}</a></h3><span class="mute">Regional ${esc(reg(c.regional).nama)}</span></div></li>`).join('') || '<li>Chapter belum ada di daftar.</li>'}</ul>` : `<div class="regs">${REGIONAL.map(r => `<a href="#regional-${r.id}"><b>${r.jumlah}</b><span><h3>HAI ${esc(r.nama)}</h3><span class="mute">${esc(r.panjang)}</span></span></a>`).join('')}</div>`}<p class="sample">Jumlah per regional mengikuti poster HAI dan masih dicocokkan dengan jumlah total.</p></section>`;
  },

  regionalDetail(id) {
    const r = reg(id); if (!r) return Pages.hilang(); const l = Store.chapters(id), sisa = r.jumlah - l.length;
    return `<section class="band dark">${jejak(['regional', 'Regional'], ['', r.nama])}<h1>HAI ${esc(r.nama)}</h1><p>${esc(r.panjang)}. ${r.jumlah} chapter. Humas wilayah: ${esc(r.humas)}</p><div class="peta">${petaRegional(r)}<div class="info"><h2>Pilih chapter</h2><ul class="list pilih">${l.map(c => `<li><a href="#chapter-${esc(c.id)}">HAI ${esc(c.nama)}</a></li>`).join('') || '<li>Nama chapter belum dimasukkan.</li>'}</ul>${sisa > 0 ? `<p class="small mute">${sisa} chapter lain menunggu data dari pengurus.</p>` : ''}</div></div></section>`;
  },

  chapterDetail(id) {
    const c = Store.chapter(id); if (!c) return Pages.hilang(); const r = reg(c.regional), n = Store.jumlah(c), ada = Store.members(id).length;
    const sos = [c.ig && [`https://www.instagram.com/${encodeURIComponent(c.ig)}/`, 'Instagram @' + c.ig], c.tiktok && [`https://www.tiktok.com/@${encodeURIComponent(c.tiktok)}`, 'TikTok @' + c.tiktok], c.yt && [`https://www.youtube.com/@${encodeURIComponent(c.yt)}`, 'YouTube @' + c.yt]].filter(Boolean);
    const dekat = Store.news().filter(b => (b.judul + ' ' + b.tempat).toLowerCase().includes(c.nama.toLowerCase()));
    return `<section class="band dark">${jejak(['regional', 'Regional'], ['regional-' + r.id, r.nama], ['', c.nama])}<div class="peta"><div><h1>HAI ${esc(c.nama)}</h1><p>${c.sejarah ? esc(c.sejarah) : 'Sejarah singkat chapter ini belum diisi.'}</p>${ada ? `<a class="btn besar" href="#member-${esc(id)}"><b>${esc(n)}</b> anggota, lihat daftarnya</a>${Store.members(id).some(m => m.no.startsWith('CONTOH')) ? '<p class="small">Jumlah dan daftar ini masih contoh.</p>' : ''}` : `<p><b>${n ? esc(n) + ' anggota.' : ''}</b> Daftar anggota belum dimasukkan.</p>`}</div>${petaRegional(r, id)}</div></section>
<section class="band two"><div><h2>Info chapter</h2><dl><dt>Ketua</dt><dd>${esc(c.ketua) || KOSONG}</dd><dt>Kontak pengurus</dt><dd>${esc(c.kontak) || KOSONG}</dd><dt>Berdiri</dt><dd>${c.berdiri ? tgl(c.berdiri) : KOSONG}</dd><dt>Regional</dt><dd><a href="#regional-${r.id}">HAI ${esc(r.nama)}</a></dd></dl>${Store.admin ? `<button data-act="ubahchapter" data-id="${esc(id)}">Ubah data chapter</button>` : ''}</div><div><h2>Media sosial</h2>${sos.length ? `<ul class="list">${sos.map(s => `<li>${luar(...s)}</li>`).join('')}</ul>` : `<p>${KOSONG}</p>`}</div></section>
${dekat.length ? `<section class="band soft"><h2>Kegiatan</h2><div class="grid" style="margin-top:20px">${dekat.slice(0, 3).map(kartuBerita).join('')}</div></section>` : ''}`;
  },

  memberDetail(id) {
    const c = Store.chapter(id); if (!c) return Pages.hilang(); const r = reg(c.regional), q = saring.member.toLowerCase(), semua = Store.members(id), l = semua.filter(m => (m.no + ' ' + m.nama).toLowerCase().includes(q));
    return `<section class="band">${jejak(['regional', 'Regional'], ['regional-' + r.id, r.nama], ['chapter-' + id, c.nama], ['', 'Anggota'])}<h1>Anggota HAI ${esc(c.nama)}</h1><p>${semua.length} anggota tercatat.</p><div style="max-width:440px;margin:18px 0"><label for="carimember">Cari nomor atau nama<input id="carimember" type="search" value="${esc(saring.member)}"></label></div>
<table><thead><tr><th>Nomor anggota</th><th>Nama</th></tr></thead><tbody>${l.map(m => `<tr><td>${esc(m.no)}</td><td>${esc(m.nama)}</td></tr>`).join('') || '<tr><td colspan="2">Tidak ada yang cocok.</td></tr>'}</tbody></table>${semua.some(m => m.no.startsWith('CONTOH')) ? '<p class="sample">Daftar ini contoh tampilan, bukan anggota sebenarnya.</p>' : ''}</section>`;
  },

  berita() {
    const l = Store.news().filter(n => saring.berita === 'Semua' || n.jenis === saring.berita);
    return `<section class="band"><h1>Berita dan dokumentasi</h1><div style="height:18px"></div>${chips('berita', ['Nasional', 'Regional', 'Chapter'])}${l.length ? `<div class="grid">${l.map(kartuBerita).join('')}</div>` : '<p>Belum ada berita untuk pilihan ini.</p>'}</section>`;
  },
  beritaDetail(id) {
    const n = Store.news().find(x => x.id === id); if (!n) return Pages.hilang(); const fotos = Store.fotos(n);
    return `<div class="cover">${n.foto ? `<img src="${esc(n.foto)}" alt="${esc(n.judul)}">` : scene(n.art, 'lebar')}</div><section class="band">${jejak(['berita', 'Berita'], ['', n.jenis])}<h1>${esc(n.judul)}</h1><p class="mute">${tgl(n.tanggal)}, ${esc(n.tempat)}</p><p style="font-size:19px;white-space:pre-line">${esc(n.isi)}</p>${/^https?:\/\//.test(n.sumber) ? `<p>Sumber: ${luar(n.sumber, new URL(n.sumber).hostname.replace('www.', ''))}</p>` : ''}${Store.admin ? `<button data-act="ubahberita" data-id="${esc(id)}">Tambah foto atau ubah</button>` : ''}</section>
${fotos.length ? `<section class="band soft"><h2>Foto kegiatan</h2><div class="gal" style="margin-top:20px">${fotos.map((s, i) => `<button data-act="foto" data-id="${esc(id)}" data-n="${i}" aria-label="Buka foto ${i + 1}"><div class="pic"><img src="${esc(s)}" alt="${esc(n.judul)}, foto ${i + 1}" loading="lazy"></div></button>`).join('')}</div></section>` : ''}`;
  },

  kalender() {
    const [y, m] = saring.bulan.split('-').map(Number), awal = new Date(y, m - 1, 1), hari = new Date(y, m, 0).getDate(), geser = (awal.getDay() + 6) % 7;
    const semua = Store.agenda(y).filter(a => saring.kalender === 'Semua' || a.jenis === saring.kalender), l = semua.filter(a => a.tanggal.startsWith(saring.bulan));
    return `<section class="band"><div class="head"><h1>Kalender</h1>${chips('kalender', ['HAI', 'Honda'])}</div><div class="two"><div><div class="row kalnav"><button data-act="bulan" data-n="-1" aria-label="Bulan sebelumnya">‹</button><h2 aria-live="polite">${awal.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</h2><button data-act="bulan" data-n="1" aria-label="Bulan berikutnya">›</button></div>
<div class="kal">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(h => `<span class="mute">${h}</span>`).join('')}${'<i></i>'.repeat(geser)}${Array.from({ length: hari }, (_, i) => { const t = `${saring.bulan}-${String(i + 1).padStart(2, '0')}`, e = l.filter(a => a.tanggal === t); return `<span class="${e.length ? (e.some(a => a.jenis === 'HAI') ? 'isi' : 'isi h') : ''}${t === hariIni() ? ' kini' : ''}"${e.length ? ` title="${esc(e.map(a => a.judul).join(', '))}"` : ''}>${i + 1}</span>`; }).join('')}</div><p class="row small"><span class="tanda">HAI</span><span class="tanda h">Honda</span></p></div>
<div><h2>Bulan ini</h2><ul class="list" style="margin-top:14px">${l.map(barisAgenda).join('') || '<li>Tidak ada agenda di bulan ini.</li>'}</ul></div></div></section>
<section class="band soft"><h2>Berikutnya</h2><ul class="list" style="margin-top:14px">${agendaDekat(6).map(barisAgenda).join('')}</ul></section>`;
  },

  gabung: () => `<section class="band two"><div><h1>Cara bergabung</h1><p>Pendaftaran dilakukan lewat chapter di kotamu, jadi langkah pertama adalah menemukan chapternya.</p><a class="btn main" href="#regional">Cari chapter</a></div><ol class="road">${LANGKAH.map(([j, i]) => `<li><b>${j}</b>${i}</li>`).join('')}</ol></section><section class="band soft"><h2>Belum ada chapter di kotamu?</h2><p>Hubungi sekretariat lewat ${SITE.email}.</p><p class="sample">Tata cara ini masih draf dan menunggu persetujuan pengurus.</p></section>`,

  hilang: () => '<section class="band"><h1>Halaman tidak ditemukan</h1><p>Mungkin sudah dihapus atau tautannya keliru.</p><a class="btn main" href="#beranda">Ke beranda</a></section>'
};
