/* Satu-satunya berkas yang menyimpan data. Saat pindah ke Laravel, ganti isi
   fungsi di sini dengan panggilan API. Hak akses admin wajib diperiksa di server. */
const Store = (() => {
  const KEY = 'hai-v1';
  let db = { chapters: null, members: null, news: null, agenda: null, pusdatin: null, admin: false };
  try { Object.assign(db, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* penyimpanan tidak tersedia */ }
  const simpan = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } };
  const id = s => (s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x') + '-' + Date.now().toString(36);
  const wajib = () => { if (!db.admin) throw Error('Hanya admin yang boleh mengubah data.'); };
  const tetap = () => { if (!simpan()) throw Error('Penyimpanan browser penuh. Data belum tersimpan.'); };
  const S = {
    get admin() { return db.admin; }, masuk() { db.admin = true; simpan(); }, keluar() { db.admin = false; simpan(); },
    chapters: r => (db.chapters || CHAPTERS).filter(c => !r || c.regional === r).sort((a, b) => a.nama.localeCompare(b.nama)),
    chapter: i => S.chapters().find(c => c.id === i),
    members: i => (db.members || MEMBERS)[i] || [],
    jumlah: c => c.jumlah || S.members(c.id).length || '',
    news: () => [...(db.news || NEWS)].sort((a, b) => b.tanggal.localeCompare(a.tanggal)),
    pusdatin: () => db.pusdatin || PENGURUS.pusdatin,
    agendaSendiri: () => db.agenda || AGENDA,
    /* gabungan agenda, berita, dan hari jadi untuk satu tahun */
    agenda(tahun) {
      const jadi = (nama, tgl, tempat, tujuan) => { const n = tahun - +tgl.slice(0, 4); return n > 0 ? [{ judul: `Hari jadi ke\u2011${n} ${nama}`, tanggal: tahun + tgl.slice(4), tempat, jenis: 'HAI', tujuan }] : []; };
      return [...S.agendaSendiri().filter(a => +a.tanggal.slice(0, 4) === tahun),
        ...S.news().filter(n => +n.tanggal.slice(0, 4) === tahun).map(n => ({ judul: n.judul, tanggal: n.tanggal, tempat: n.tempat, jenis: 'HAI', tujuan: 'berita-' + n.id })),
        ...jadi('HAI', SITE.berdiri, 'Nasional', 'profil'), ...S.chapters().filter(c => c.berdiri).flatMap(c => jadi('HAI ' + c.nama, c.berdiri, c.nama, 'chapter-' + c.id))
      ].sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    },
    simpanChapter(d) {
      wajib(); const lama = S.chapter(d.id), reg = REGIONAL.find(r => r.id === d.regional), bersih = s => s.trim().replace(/^@/, '');
      const c = { ...(lama || { id: id(d.nama), xy: null }), nama: d.nama.trim(), regional: reg.id, berdiri: d.berdiri, ketua: d.ketua.trim(), kontak: d.kontak.trim(), jumlah: d.jumlah, sejarah: d.sejarah.trim(), ig: bersih(d.ig), tiktok: bersih(d.tiktok), yt: bersih(d.yt) };
      const semua = S.chapters(); db.chapters = lama ? semua.map(x => x.id === c.id ? c : x) : [...semua, c]; tetap(); return c.id;
    },
    hapusChapter(i) { wajib(); db.chapters = S.chapters().filter(c => c.id !== i); db.members = { ...(db.members || MEMBERS) }; delete db.members[i]; tetap(); },
    /* tempel dari Excel: nomor lalu nama. Nomor yang sama diperbarui. */
    imporMember(i, teks, ganti) {
      wajib(); const peta = new Map(ganti ? [] : S.members(i).map(m => [m.no, m])); let masuk = 0, lewat = 0;
      for (const b of teks.split('\n')) { if (!b.trim()) continue; const m = b.match(/^\s*([^\t;,]+)[\t;,]\s*([^\t;]+)/); if (m) { peta.set(m[1].trim(), { no: m[1].trim(), nama: m[2].trim() }); masuk++; } else lewat++; }
      if (!masuk) throw Error('Belum ada baris yang terbaca. Tulis nomor, lalu koma atau tab, lalu nama.');
      db.members = { ...(db.members || MEMBERS), [i]: [...peta.values()] }; tetap(); return { masuk, lewat };
    },
    hapusMember(i, no) { wajib(); db.members = { ...(db.members || MEMBERS), [i]: S.members(i).filter(m => m.no !== no) }; tetap(); },
    fotos: n => n.fotos || (n.foto ? [n.foto] : []),
    ubahBerita(daftar) { wajib(); const lama = db.news; db.news = daftar; try { tetap(); } catch (e) { db.news = lama; throw Error('Penyimpanan browser penuh. Kurangi jumlah foto.'); } },
    /* d.baru = foto tambahan. Foto pertama menjadi sampul. */
    simpanBerita({ id: i, baru, ...d }) {
      const lama = S.news().find(n => n.id === i), fotos = [...(lama ? S.fotos(lama) : []), ...baru];
      const n = { art: 'gunung', sumber: '', utama: true, ...lama, ...d, id: lama ? i : id(d.judul), fotos, foto: fotos[0] || '' };
      S.ubahBerita(lama ? S.news().map(x => x.id === i ? n : x) : [n, ...S.news()]); return n.id;
    },
    aturFoto(i, f) { S.ubahBerita(S.news().map(n => { if (n.id !== i) return n; const fotos = f([...S.fotos(n)]); return { ...n, fotos, foto: fotos[0] || '' }; })); },
    hapusBerita(i) { wajib(); db.news = S.news().filter(n => n.id !== i); tetap(); },
    simpanAgenda(d) { wajib(); db.agenda = [...S.agendaSendiri(), { id: id(d.judul), ...d }]; tetap(); },
    hapusAgenda(i) { wajib(); db.agenda = S.agendaSendiri().filter(a => a.id !== i); tetap(); },
    simpanPusdatin(t) { wajib(); db.pusdatin = t.split('\n').map(b => b.split(',').map(x => x.trim())).filter(b => b[0]).map(([n, j]) => [n, j || '']); tetap(); }
  };
  return S;
})();

function hariIni() { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); }
function lokal(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function tgl(s) { return lokal(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); }
function sisaHari(s) { return Math.round((lokal(s) - lokal(hariIni())) / 864e5); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'); }
