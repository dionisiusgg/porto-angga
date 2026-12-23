const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link = (url, teks, kosong) => url
  ? `<a class="more" href="${esc(url)}" target="_blank" rel="noopener">${teks}</a>`
  : `<span class="soon">${kosong}</span>`;

const stk = (id, col, w) => `<svg class="stk" viewBox="0 0 100 100" aria-hidden="true"><use href="#${id}" width="100" height="${w||100}" style="color:${col}"/></svg>`;
const mock = {
  uiux: '<div class="phone"><i></i><i></i><i></i></div><div class="phone"><i></i><i></i><i></i></div>' + stk('pad','#ff8a1f',70),
  web: '<div class="browser"><i></i><i></i><i></i><i></i></div>' + stk('note','#8fe3c4'),
  data: '<div class="browser"><i></i><i></i><i></i><i></i></div>' + stk('sun','#ffc93c'),
  video: '<div class="player"><i></i></div>' + stk('ball','#fff')
};

const ytThumb = p => p.yt ? `https://i.ytimg.com/vi/${p.yt}/maxresdefault.jpg` : p.gambar;
document.getElementById('grid').innerHTML = PROYEK.map(p => `
  <article data-j="${p.jenis}">
    <div class="cover ${p.jenis}${p.fit?' fit':''}">${ytThumb(p) ? `<img src="${esc(ytThumb(p))}" alt="Tampilan ${esc(p.judul)}" loading="lazy" ${p.yt ? `onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(p.yt)}/hqdefault.jpg'"` : ''}>` : mock[p.jenis]}</div>
    <h3>${esc(p.judul)}</h3>
    <p class="label">${esc(p.label)}</p>
    <p>${esc(p.isi)}</p>
    ${p.link ? link(p.link, 'Buka proyek', '') : ''}
  </article>`).join('');

document.getElementById('certs').innerHTML = SERTIFIKAT.map(s => `
  <li><strong>${esc(s.judul)}</strong><span>${esc(s.penerbit)}</span><span>${esc(s.tahun)}</span>${link(s.file, 'Lihat', 'Belum diunggah')}</li>`).join('');

document.getElementById('papers').innerHTML = TULISAN.map(t => `
  <article class="paper"><p class="label">${esc(t.jenis)}</p><div><h3>${esc(t.judul)}</h3><p>${esc(t.ringkasan)}</p>${link(t.file, 'Baca PDF', 'Belum diunggah')}</div></article>`).join('');

document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('#grid article').forEach(a => a.hidden = b.dataset.f !== 'all' && a.dataset.j !== b.dataset.f);
});
