{
const WA = '201038986161';
const FALLBACK = 'https://claude.ai/artifact/3eyeFXrHR1mBDm7DFMXc77'; // الكتالوج القديم: بيتستخدم في لينكات المعاينة بس
const M = window.MODELS, $ = id => document.getElementById(id);
const full = p => `img/${p}.jpg`, thumb = p => `img/t/${p}.webp`;
const key = c => c.photos[0].split('-')[1];
const find = code => M.find(m => m.code === +code);
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const nCol = n => n > 2 ? `${n} ألوان` : n === 2 ? 'لونين' : 'لون واحد';
const price = m => m.price ? `${m.price} جنيه` : '';
const preview = !/^https?:$/.test(location.protocol) || /claude|localhost|127\.0/.test(location.hostname);
const link = (m, c) => (preview ? FALLBACK : new URL(`${m.code}.html`, location.href).href.split('#')[0]) + `#m${m.code}-${key(c)}`;
const toast = t => { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e.h); e.h = setTimeout(() => e.classList.remove('on'), 2600); };
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* الشماعات في أول الصفحة */
$('rail').insertAdjacentHTML('beforeend', [[7001, 3], [7008, 0], [7015, 2]].map(([code, i]) => { const m = find(code), c = m.colors[i];
  return `<a class="hang" href="#m${code}-${key(c)}"><svg aria-hidden="true"><use href="#i-hook"/></svg><img src="${full(c.photos[0])}" alt="${m.category}، موديل ${code} ${c.name}" width="900" height="1350" fetchpriority="high"><span>${code}</span></a>`; }).join(''));

/* الموديلات */
let cat = 'الكل';
const cats = ['الكل', ...new Set(M.map(m => m.category))];
const norm = s => s.replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase();
const sw = (m, on) => m.colors.map((c, i) => `<button class="sw" type="button" data-i="${i}" style="--c:${c.hex}" title="${c.name}" aria-label="${c.name}" aria-pressed="${i === on}"><i></i></button>`).join('');
const drawGrid = () => {
  $('cats').innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === cat}">${c}</button>`).join('');
  const q = norm($('q').value.trim());
  const list = M.filter(m => (cat === 'الكل' || m.category === cat) && (!q || norm([m.code, m.name, m.category, m.desc, ...m.colors.map(c => c.name)].join(' ')).includes(q)));
  $('found').textContent = list.length > 10 ? `${list.length} موديل` : list.length > 2 ? `${list.length} موديلات` : list.length === 2 ? 'موديلين' : list.length ? 'موديل واحد' : '';
  $('grid').innerHTML = list.map(m => `<article class="card" data-code="${m.code}"><a href="#m${m.code}-${key(m.colors[0])}"><div class="pic"><img src="${thumb(m.colors[0].photos[0])}" alt="${m.category}، موديل ${m.code}" loading="lazy" width="480" height="720"></div><h3>${m.code}</h3></a><p class="price">${price(m)}</p><p>${m.desc}</p><div class="sws" role="group" aria-label="ألوان موديل ${m.code}">${sw(m, 0)}</div></article>`).join('')
    || '<p class="none">مفيش موديل بالوصف ده. جرّبي كود تاني أو اختاري "الكل".</p>';
};
$('cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.textContent; drawGrid(); [...$('cats').children].find(x => x.textContent === cat).focus(); };
$('q').oninput = drawGrid;
$('grid').onclick = e => { const b = e.target.closest('.sw'); if (!b) return;
  const card = b.closest('.card'), c = find(card.dataset.code).colors[b.dataset.i];
  card.querySelector('img').src = thumb(c.photos[0]); card.querySelector('a').href = `#m${card.dataset.code}-${key(c)}`;
  card.querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x === b)); };

/* صفحة الموديل */
let cur, ci = 0, ph = 0, size = null, homeY = 0;
const msg = (m, c, s, n) => `كود ${m.code} - لون: ${c.name} - مقاس: ${s || 'هحدده معاكم'}${n > 1 ? ` - عدد: ${n}` : ''}\nالصورة: ${link(m, c)}`;
const drawProduct = () => {
  const m = cur, c = m.colors[ci], i = M.indexOf(m), pv = M[i - 1], nx = M[i + 1];
  $('product').innerHTML = `<a class="back" href="#models"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-back"/></svg>كل الموديلات</a>
  <div class="pd"><div class="big"><img src="${full(c.photos[ph])}" alt="${m.category}، موديل ${m.code} ${c.name}" width="900" height="1350">
    ${c.photos.length > 1 ? `<div class="ths" id="ths">${c.photos.map((p, k) => `<button type="button" aria-label="صورة ${k + 1}" aria-pressed="${k === ph}"><img src="${thumb(p)}" alt=""></button>`).join('')}</div>` : ''}</div>
  <div class="pinfo"><p class="cat">${m.category}</p><h1>موديل ${m.code}</h1><p class="desc">${m.desc}</p>${m.price ? `<p class="price">${price(m)}</p>` : ''}
    <p class="lab">اللون: <span>${c.name}، من ${nCol(m.colors.length)}</span></p><div class="sws" id="psw" role="group" aria-label="اللون">${sw(m, ci)}</div>
    <p class="lab">المقاس <span>من 60 لحد 100 كيلو. مش متأكدة؟ سيبيه ونحدده سوا</span></p><div class="sizes" id="sizes" role="group" aria-label="المقاس">${['1', '2'].map(s => `<button type="button" aria-pressed="${s === size}">${s}</button>`).join('')}</div>
    <div class="buy"><button class="btn gold" id="add" type="button"><svg><use href="#i-bag"/></svg>أضيفي للشنطة</button><a class="btn green" href="${wa('أهلاً لاكازا، عايزة أطلب:\n' + msg(m, c, size, 1))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>اطلبيه على واتساب</a></div>
    <button class="copyl" id="copy" type="button">انسخي لينك الموديل</button>
    <div class="pn">${pv ? `<a href="#m${pv.code}-${key(pv.colors[0])}">اللي قبله ${pv.code}</a>` : '<span></span>'}${nx ? `<a href="#m${nx.code}-${key(nx.colors[0])}">اللي بعده ${nx.code}</a>` : ''}</div></div></div>`;
};
$('product').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const c = cur.colors[ci];
  let again;
  if (b.classList.contains('sw')) { ci = +b.dataset.i; ph = 0; history.replaceState(null, '', `#m${cur.code}-${key(cur.colors[ci])}`); drawProduct(); again = `#psw [data-i="${ci}"]`; }
  else if (b.parentNode.id === 'sizes') { size = size === b.textContent ? null : b.textContent; const k = [...b.parentNode.children].indexOf(b); drawProduct(); again = `#sizes button:nth-child(${k + 1})`; }
  else if (b.parentNode.id === 'ths') { ph = [...b.parentNode.children].indexOf(b); drawProduct(); again = `#ths button:nth-child(${ph + 1})`; }
  else if (b.id === 'add') { const o = bag.find(x => x.code === cur.code && x.color === key(c) && x.size === size); o ? o.n++ : bag.push({ code: cur.code, color: key(c), size, n: 1 }); drawBag(); toast(`موديل ${cur.code} اتضاف للشنطة`); }
  else if (b.id === 'copy') navigator.clipboard?.writeText(link(cur, c)).then(() => toast('اللينك اتنسخ'), () => toast('النسخ مش متاح هنا'));
  if (again) $('product').querySelector(again).focus({ preventScroll: true });
};

/* التنقل: ‎#m7004-olive‎ بيفتح الموديل باللون */
const title = 'لاكازا ستور | عبايات وجلابيات قطيفة';
const route = () => {
  const h = /^#m(\d+)-([a-z]+)$/.exec(location.hash), m = h ? find(h[1]) : !location.hash && document.documentElement.dataset.model && find(document.documentElement.dataset.model);
  if (m) {
    if (!cur) homeY = scrollY;
    if (cur !== m) size = null;
    cur = m; ci = Math.max(0, h ? m.colors.findIndex(c => key(c) === h[2]) : 0); ph = 0;
    drawProduct(); $('home').hidden = true; $('product').hidden = false; document.title = `موديل ${m.code} | لاكازا ستور`;
    scrollTo({ top: 0, behavior: 'instant' }); $('product').focus({ preventScroll: true });
  } else {
    const was = cur; cur = null; $('home').hidden = false; $('product').hidden = true; document.title = title;
    if (was && location.hash === '#models' && homeY > 300) scrollTo({ top: homeY, behavior: 'instant' });
    else if (was) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
};
addEventListener('hashchange', route);

/* الشنطة */
let bag = [];
try { bag = (JSON.parse(localStorage.getItem('lacasa-bag')) || []).filter(x => find(x.code)?.colors.some(c => key(c) === x.color)); } catch {}
const drawBag = () => {
  try { localStorage.setItem('lacasa-bag', JSON.stringify(bag)); } catch {}
  $('count').textContent = bag.reduce((a, x) => a + x.n, 0);
  const rows = bag.map(x => { const m = find(x.code); return [x, m, m.colors.find(c => key(c) === x.color)]; });
  $('bagList').innerHTML = rows.map(([x, m, c], i) => `<div class="it" data-k="${i}"><img src="${thumb(c.photos[0])}" alt="" width="72" height="108"><div><b>موديل ${m.code}</b>${c.name}، ${x.size ? 'مقاس ' + x.size : 'المقاس يتحدد معانا'}<div class="qty"><button type="button" data-d="1" aria-label="زوّدي">+</button><span>${x.n}</span><button type="button" data-d="-1" aria-label="قلّلي">−</button></div></div><button class="rm" type="button">شيليه</button></div>`).join('') || '<p class="empty">الشنطة فاضية. اختاري موديل وضيفيه هنا.</p>';
  $('waAll').hidden = !bag.length;
  $('waAll').href = wa('أهلاً لاكازا، عايزة أطلب:\n' + rows.map(([x, m, c]) => msg(m, c, x.size, x.n)).join('\n\n'));
};
$('bagBtn').onclick = () => $('bag').showModal();
$('bagX').onclick = () => $('bag').close();
$('bag').onclick = e => {
  if (e.target === $('bag')) return $('bag').close();
  const b = e.target.closest('.it button'); if (!b) return; const k = +b.closest('.it').dataset.k;
  bag[k].n += b.dataset.d ? +b.dataset.d : -bag[k].n; if (bag[k].n < 1) bag.splice(k, 1); drawBag();
  ($('bagList').querySelector(b.dataset.d ? `[data-k="${k}"] [data-d="${b.dataset.d}"]` : '.rm') || $('bagX')).focus();
};
drawGrid(); drawBag(); route();
}
