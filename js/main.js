const $ = (q, g = document) => g.querySelector(q), $$ = (q, g = document) => [...g.querySelectorAll(q)], html = document.documentElement;
const kep = (x, a, b) => Math.min(b, Math.max(a, x)), chuot = matchMedia('(hover:hover) and (pointer:fine)').matches;
setTimeout(() => { html.classList.remove('mo'); $('#mo-dau')?.remove(); }, html.classList.contains('mo') ? MO_DAU : 0);
/* cuộn: một lần tính cho mỗi khung hình */
const viecCuon = []; let choCuon = 0; const chayCuon = () => { choCuon = 0; const y = scrollY, h = innerHeight; viecCuon.forEach(f => f(y, h)); };
const khiCuon = f => { viecCuon.push(f); f(scrollY, innerHeight); };
addEventListener('scroll', () => { choCuon ||= requestAnimationFrame(chayCuon); }, { passive: true }); addEventListener('resize', chayCuon);
/* .song: đang thấy, .da: đã hiện một lần */
const qSong = new IntersectionObserver(E => E.forEach(e => e.target.classList.toggle('song', e.isIntersecting)), { rootMargin: '8% 0px' });
const qDa = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); qDa.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
$$('.vung').forEach(v => { qSong.observe(v); qDa.observe(v); });
/* thẻ nghiêng theo chuột */
if (chuot) $$('[data-nghieng]').forEach(t => { const m = +t.dataset.nghieng || 8; t.onpointermove = e => { const r = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * m + 'deg'); t.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * m + 'deg'); }; t.onpointerleave = () => { t.style.setProperty('--ry', '0deg'); t.style.setProperty('--rx', '0deg'); }; });
/* đọc báo cáo */
const hop = $('#hop'), kho = $('#hopTrang'), xem = $('#xem'); let nho;
const moBai = (n, tr = 1) => { const [ten, so] = BAI[n - 1]; $('#hopTen').textContent = `Bài ${n}. ${ten}`; const p = $('#hopPdf'); p.href = `assets/pdf/bai-${n}.pdf`; p.download = `${TEP}-bai-${n}.pdf`;
  kho.innerHTML = Array.from({ length: so }, (_, i) => `<img src="assets/trang/b${n}-${i + 1}.webp" alt="Bài ${n}, trang ${i + 1}" loading="${i < 2 || i === tr - 1 ? 'eager' : 'lazy'}" width="1240" height="1754">`).join('');
  $$('.hop-bai button').forEach(b => +b.dataset.bai === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  if (!hop.open) hop.showModal(); html.style.overflow = 'hidden'; kho.scrollTop = 0; if (tr > 1) requestAnimationFrame(() => { kho.scrollTop = kho.children[tr - 1].offsetTop - kho.offsetTop - 8; }); };
document.addEventListener('click', e => { const b = e.target.closest('[data-bai]'), a = e.target.closest('[data-anh]'); if (b) { if (!hop.open) nho = b; moBai(+b.dataset.bai, +b.dataset.trang || 1); } else if (a) { nho = a; $('img', xem).src = a.dataset.anh; $('img', xem).alt = $('img', a)?.alt || ''; xem.showModal(); html.style.overflow = 'hidden'; } });
[hop, xem].forEach(d => { d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.onclose = () => { html.style.overflow = ''; nho?.focus({ preventScroll: true }); }; });
$('#hopDong').onclick = () => hop.close(); $('#xemDong').onclick = () => xem.close();
/* ---- Minh Ánh: bộ photocard ---- */
const PT = 'M20 34C8 25 2 18 2 11 2 5 6 2 11 2c4 0 7 2 9 6 2-4 5-6 9-6 5 0 9 3 9 9 0 7-6 14-18 23z', MAUT = ['#7546cf', '#ff8fc0', '#ffd35c', '#b893ff'];
const noTim = (x, y, n = 9, xa = 130) => { if ($$('.tim-bay').length > 60) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, d = xa * (.4 + Math.random() * .7), s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 40 36'); s.setAttribute('class', 'tim-bay'); s.innerHTML = `<path d="${PT}"/>`; s.style.cssText = `left:${x}px;top:${y}px;--w:${14 + Math.random() * 22}px;--f:${MAUT[i % 4]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 50}px;--q:${(Math.random() - .5) * 120}deg`; s.onanimationend = () => s.remove(); document.body.append(s); } };
document.addEventListener('click', e => { if (e.target.closest('.nut,.the,.o,#nav a,.khay button')) noTim(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2); });
/* vệt tim theo chuột */
if (chuot) { let lx = 0, ly = 0; addEventListener('pointermove', e => { if (Math.hypot(e.clientX - lx, e.clientY - ly) > 130) { lx = e.clientX; ly = e.clientY; noTim(lx, ly + 12, 1, 46); } }, { passive: true }); }
/* chibi leo dọc mép phải theo tiến độ đọc */
const leo = $('#leo'); khiCuon((y, h) => { const t = y / Math.max(1, document.documentElement.scrollHeight - h); leo.style.setProperty('--y', 90 + t * (h - 235) + 'px'); });
/* kéo một vật bằng chuột hoặc tay, toạ độ theo % của khung */
const keoDan = (el, khung, giua) => { el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('cam'); const r = khung.getBoundingClientRect(), b = { x: parseFloat(getComputedStyle(el).left), y: parseFloat(getComputedStyle(el).top) }, x0 = e.clientX, y0 = e.clientY; const di = m => { let l = (b.x + m.clientX - x0) / r.width * 100, t = (b.y + m.clientY - y0) / r.height * 100; if (giua) { l = kep(l, 2, 98); t = kep(t, 2, 98); } el.style.setProperty('--l', l + '%'); el.style.setProperty('--t', t + '%'); }; const tha = m => { el.classList.remove('cam'); el.removeEventListener('pointermove', di); el.removeEventListener('pointerup', tha); el.removeEventListener('pointercancel', tha); if (m.type === 'pointerup') noTim(m.clientX, m.clientY, 6, 90); }; el.addEventListener('pointermove', di); el.addEventListener('pointerup', tha); el.addEventListener('pointercancel', tha); }); };
$$('.dan').forEach(d => keoDan(d, $('.top')));
/* biển lightstick đổi màu */
const bien = $('#bien'); let mauDen = 0; $('#doiDen').onclick = () => { bien.classList.remove('m' + mauDen); mauDen = (mauDen + 1) % 4; bien.classList.add('m' + mauDen); };
/* trang trí card */
const kt = $('#khungThe'), NEN = [['#c9b2ff', '#8f63e6'], ['#ffd0e4', '#ef7fb0'], ['#ffeb9f', '#f7b53c'], ['#8d6be0', '#40257f'], ['#bfeaff', '#5aa9e6']]; let nenI = 0;
const them = (n, l = 20 + Math.random() * 60, t = 12 + Math.random() * 70) => { if ($$('button', kt).length >= 14) $('button', kt).remove(); const nhoBe = /den|timve|chibi/.test(n), b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Sticker trên card'); b.dataset.n = n; b.style.cssText = `--w:${nhoBe ? 22 : 40}%;--l:${l}%;--t:${t}%;--g:${((Math.random() - .5) * 36).toFixed(1)}deg`; b.innerHTML = `<img src="assets/img/${n}.webp" alt="" draggable="false">`; b.ondblclick = () => b.remove(); b.onkeydown = e => { if (e.key === 'Delete' || e.key === 'Backspace') b.remove(); }; keoDan(b, kt, true); kt.append(b); };
$$('#khay button').forEach(b => b.onclick = () => them(b.dataset.n));
const doiNen = () => { nenI = (nenI + 1) % NEN.length; kt.style.setProperty('--a', NEN[nenI][0]); kt.style.setProperty('--b', NEN[nenI][1]); };
$('#doiNen').onclick = doiNen;
$('#ngauNhien').onclick = () => { $$('button', kt).forEach(b => b.remove()); doiNen(); const T = $$('#khay button').map(b => b.dataset.n).sort(() => Math.random() - .5).slice(0, 6), C = [[14, 12], [84, 16], [10, 52], [90, 50], [18, 90], [82, 90]]; T.forEach((n, i) => setTimeout(() => them(n, ...C[i]), i * 130)); };
$('#luuThe').onclick = async () => { const W = 880, H = 1312, c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'), g = q.createRadialGradient(W / 2, H * .4, 0, W / 2, H * .4, H * .7); g.addColorStop(0, NEN[nenI][0]); g.addColorStop(1, NEN[nenI][1]); q.fillStyle = '#fffdfb'; q.fillRect(0, 0, W, H); q.fillStyle = g; q.fillRect(24, 24, W - 48, H - 48); const m = $(':scope>img', kt), mh = W * .9 * m.naturalHeight / m.naturalWidth; q.drawImage(m, W * .05, H - 24 - mh, W * .9, mh); $$('button', kt).forEach(b => { const i = $('img', b), s = b.style, w = parseFloat(s.getPropertyValue('--w')) / 100 * (W - 48), h = w * i.naturalHeight / i.naturalWidth; q.save(); q.translate(24 + parseFloat(s.getPropertyValue('--l')) / 100 * (W - 48), 24 + parseFloat(s.getPropertyValue('--t')) / 100 * (H - 48)); q.rotate(parseFloat(s.getPropertyValue('--g')) * Math.PI / 180); q.drawImage(i, -w / 2, -h / 2, w, h); q.restore(); }); try { const a = document.createElement('a'); a.download = 'photocard.png'; a.href = c.toDataURL('image/png'); a.click(); } catch (e) { $('#luuThe').textContent = 'Mở bản trên mạng để lưu'; } };
new IntersectionObserver((E, o) => { if (E[0].isIntersecting) { o.disconnect(); $('#ngauNhien').click(); } }, { threshold: .4 }).observe(kt);
