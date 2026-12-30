/* Ilustrasi asli dalam SVG, dipakai sampai ada foto kegiatan sungguhan. */
const MOTOR = `<g stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="130" cy="158" rx="122" ry="6" fill="#000000" opacity=".35"/>
<path d="M58 130 L112 112 M189 76 L207 130" stroke="#80878b" stroke-width="9"/>
<g fill="#0c0c0c"><circle cx="55" cy="130" r="28"/><circle cx="207" cy="130" r="28"/></g>
<g fill="none" stroke="#c3c9cc" stroke-width="3"><circle cx="55" cy="130" r="17"/><circle cx="207" cy="130" r="17"/><path d="M55 113v34M38 130h34M43 118l24 24M67 118l-24 24M207 113v34M190 130h34M195 118l24 24M219 118l-24 24"/></g>
<path d="M64 124 L18 100 L15 110 L58 136Z" fill="#a4abaf"/>
<path d="M26 76 Q62 64 106 78 L124 102 L148 104 L166 62 L186 54 L200 74 L190 102 L170 120 L112 124 L84 114 L40 100Z" fill="#fff"/>
<path d="M40 100 L84 114 L112 124 L170 120 L190 102 L150 110 L118 108 L98 92Z" fill="#8d9296"/>
<path d="M52 82 L98 88 L90 100 L58 94Z" fill="#e1141c"/><path d="M168 74 L186 68 L180 98 L160 104Z" fill="#e1141c"/>
<path d="M24 76 Q60 56 110 76 L104 84 Q64 74 28 84Z" fill="#0c0c0c"/>
<path d="M172 60 L160 20 L170 20 L190 54Z" fill="#dfe5e8" opacity=".85"/>
<path d="M184 60 L206 74 L194 84Z" fill="#ffffff"/>
<path d="M174 108 Q206 84 238 112 L230 116 Q206 98 182 114Z" fill="#8d9296"/>
<rect x="0" y="36" width="42" height="34" rx="5" fill="#26292b"/><path d="M0 50h42" stroke="#80878b" stroke-width="3"/>
<path d="M168 58 L150 46" stroke="#0c0c0c" stroke-width="6"/>
<path d="M84 68 L126 76 L138 102" fill="none" stroke="#1f2326" stroke-width="17"/><path d="M134 104h18" stroke="#0c0c0c" stroke-width="10"/>
<path d="M82 66 Q84 34 102 18" fill="none" stroke="#33383c" stroke-width="30"/><path d="M106 24 L122 46 L150 46" fill="none" stroke="#474d52" stroke-width="12"/>
<circle cx="112" cy="-6" r="18" fill="#fff"/><path d="M114 -12h17q1 8-4 13h-13z" fill="#0c0c0c"/></g>`;

const POSISI = { // letak motor per suasana, supaya gambar tidak seragam
  gunung: ['translate(430 300) scale(.8)', 'translate(150 312) scale(.72)'],
  pantai: ['translate(620 262) scale(-1.05 1.05)'], danau: ['translate(90 322) scale(.68)'],
  kota: ['translate(265 248) scale(1.12)'], malam: ['translate(700 285) scale(-.9 .9)'],
  latihan: ['translate(300 268) scale(1)']
};
/* ukuran: 'hero' untuk beranda, 'lebar' untuk kepala halaman detail */
function scene(jenis, ukuran) {
  const hero = ukuran === 'hero';
  const P = { // langit atas, langit bawah, jauh, tengah, dekat, jalan
    gunung: ['#c00d16', '#f2564c', '#8f1016', '#5c0c11', '#2b1012', '#111111'],
    pantai: ['#d8232a', '#ffb3a8', '#8f1016', '#34474f', '#2b1012', '#111111'],
    danau: ['#8d9aa0', '#eef1f2', '#5f6a70', '#34474f', '#232a2d', '#111111'],
    malam: ['#0b0b0d', '#5c0c11', '#2a2a2e', '#1c1c20', '#141416', '#080808'],
    kota: ['#e8453f', '#ffd2ca', '#a8161c', '#6b0f14', '#2b1012', '#111111'],
    latihan: ['#b9bfc2', '#f4f5f5', '#8b9296', '#c0141b', '#3a3f42', '#111111']
  }[jenis];
  const n = 's' + (scene.n = (scene.n || 0) + 1), [a, b, c, d, e, f] = P;
  const air = jenis === 'pantai' || jenis === 'danau';
  const gedung = (x, w, h) => `<rect x="${x}" y="${330 - h}" width="${w}" height="${h}"/>`;
  const tengah = jenis === 'kota' || jenis === 'malam'
    ? `<g fill="${c}">${[[0, 90, 90], [120, 60, 150], [210, 100, 80], [340, 50, 190], [420, 110, 110], [560, 60, 170], [650, 120, 90], [790, 60, 140]].map(x => gedung(...x)).join('')}</g><g fill="${d}">${[[40, 100, 60], [170, 70, 100], [290, 90, 70], [460, 70, 90], [610, 90, 60], [720, 100, 80]].map(x => gedung(...x)).join('')}</g>${jenis === 'malam' ? `<g fill="#ffffff">${Array.from({ length: 26 }, (_, i) => `<rect x="${(i * 73) % 790}" y="${262 + (i * 29) % 58}" width="6" height="8"/>`).join('')}</g>` : ''}`
    : jenis === 'latihan' ? `<path d="M0 300Q200 250 400 285T800 260V340H0Z" fill="${c}"/>`
    : `<path d="M-20 330Q170 270 270 150Q292 124 318 132Q340 146 362 134Q384 150 420 196Q520 300 820 322V372H-20Z" fill="${c}"/><path d="M318 132Q340 146 362 134Q384 150 420 196Q520 300 820 322V372H380Q400 240 340 146Z" fill="${air ? '#3d0b0e' : d}" opacity=".45"/><path d="M-20 340Q80 250 180 290T430 280T640 230T820 290V372H-20Z" fill="${air ? '#5c0c11' : d}"/>`;
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="${hero ? 'xMaxYMax' : 'xMidYMax'} slice" aria-hidden="true"><defs><linearGradient id="${n}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".75" stop-color="${b}"/></linearGradient></defs>
<rect width="800" height="500" fill="url(#${n})"/><circle cx="${hero ? 600 : 560}" cy="${jenis === 'malam' ? 90 : 175}" r="${jenis === 'malam' ? 34 : 70}" fill="${jenis === 'malam' ? '#dfe5e8' : '#ffffff'}"/>${tengah}
${air ? `<rect y="318" width="800" height="90" fill="${d}"/><path d="M500 336h120M540 352h90M480 368h60M120 344h80M200 362h110" stroke="#dfe5e8" stroke-width="4" stroke-linecap="round" opacity=".7"/>` : ''}
<path d="M0 ${air ? 392 : 330}Q180 ${air ? 370 : 300} 380 ${air ? 396 : 345}T800 ${air ? 380 : 320}V500H0Z" fill="${e}"/>
<path d="M0 418Q400 402 800 418V500H0Z" fill="${f}"/><path d="M-10 474Q400 460 810 474" fill="none" stroke="#ffffff" stroke-width="6" stroke-dasharray="46 34"/>
${jenis === 'latihan' ? `<g fill="#e1141c">${[90, 190, 620, 710].map(x => `<path d="M${x} 440l14-44l14 44z"/>`).join('')}</g>` : ''}
${(hero ? ['translate(470 262) scale(1.16)'] : ukuran === 'lebar' ? ['translate(500 332) scale(.62)', 'translate(300 332) scale(.62)'] : POSISI[jenis]).map(t => `<g transform="${t}">${MOTOR}</g>`).join('')}</svg>`;
}
const gambar = f => `<div class="pic">${f.foto ? `<img src="${esc(f.foto)}" alt="${esc(f.judul)}">` : scene(f.art)}</div>`;
const LOGO = '<img src="img/logo.png" alt="" width="305" height="381">';
