const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a);
function add(cls, text, styles = {}, life) {
  const e = document.createElement('span');
  e.className = cls; e.textContent = text;
  for (const k in styles) e.style.setProperty(k, styles[k]);
  document.body.append(e);
  if (life) setTimeout(() => e.remove(), life);
  return e;
}

/* floating hearts, sparkles, heart burst */
function heart() {
  const t = rnd(9, 16);
  add('fx', ['♥', '♡', '❀'][rnd(0, 3) | 0], { left: rnd(0, 95) + 'vw', 'font-size': rnd(13, 28) + 'px', 'animation-duration': t + 's', '--x': rnd(-70, 70) + 'px', '--r': rnd(-90, 90) + 'deg' }, t * 1000);
}
setInterval(() => document.hidden || heart(), 900);
setInterval(() => document.hidden || add('spark', '✦', { left: rnd(0, 95) + 'vw', top: rnd(0, 95) + 'vh' }, 2000), 600);
function burst(n) {
  for (let i = 0; i < n; i++) add('boom', '♥', { '--x': rnd(-48, 48) + 'vw', '--y': rnd(-48, 48) + 'vh' }, 1500);
}

/* page transitions */
const veil = add('veil', '♡');
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a) return;
  e.preventDefault();
  veil.classList.add('on');
  setTimeout(() => location.href = a.href, 700);
});
addEventListener('pageshow', () => veil.classList.remove('on'));

/* countdown: 1 Jan 2027 00:00 in Tunisia (UTC+1) = 31 Dec 2026 23:00 UTC */
if ($('#count')) {
  const end = Date.UTC(2026, 11, 31, 23, 0, 0);
  let done = false;
  const tick = () => {
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) =>
      $('#count').children[i].firstChild.textContent = String(v | 0).padStart(2, '0'));
    if (!s && !done) { done = true; $('#title').textContent = 'Happy New Year, Eya ♡'; $('#note').textContent = 'It’s 2027!'; burst(60); }
  };
  tick(); setInterval(tick, 250);
}

/* envelope */
if ($('.env')) $('.env').onclick = e => {
  const env = e.currentTarget;
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  setTimeout(() => { document.querySelectorAll('.later').forEach(x => x.classList.add('show')); burst(45); }, 1700);
};

/* polaroids appear one by one */
let waiting = 0;
const seen = new IntersectionObserver(list => list.forEach(x => {
  if (!x.isIntersecting) return;
  seen.unobserve(x.target);
  setTimeout(() => { x.target.classList.add('show'); waiting--; }, waiting++ * 350);
}));
document.querySelectorAll('.pol').forEach(p => seen.observe(p));

/* music player */
const au = $('audio');
if (au) {
  const play = $('#play'), seek = $('#seek'), info = $('#info');
  const fmt = s => (s / 60 | 0) + ':' + String(s % 60 | 0).padStart(2, '0');
  const missing = () => info.textContent = 'Add the song as music/song.mp3';
  play.onclick = () => au.paused ? au.play().catch(missing) : au.pause();
  au.onerror = missing;
  au.onplay = au.onpause = () => {
    document.body.classList.toggle('playing', !au.paused);
    play.textContent = au.paused ? 'Play ♡' : 'Pause';
  };
  au.ontimeupdate = () => {
    if (!au.duration) return;
    seek.value = au.currentTime / au.duration * 100;
    info.textContent = fmt(au.currentTime) + ' / ' + fmt(au.duration);
  };
  seek.oninput = () => { if (au.duration) au.currentTime = seek.value / 100 * au.duration; };
  $('#vol').oninput = e => au.volume = e.target.value;
  for (let i = 0; i < 20; i++) {
    const bar = document.createElement('i');
    bar.style.setProperty('--d', -rnd(0, 1.6) + 's');
    $('.eq').append(bar);
  }
}

/* night sky + heart finale */
if ($('.night')) {
  for (let i = 0; i < 80; i++) add('star', '', { left: rnd(0, 100) + 'vw', top: rnd(0, 100) + 'vh', '--d': rnd(0, 3) + 's' });
  $('#last').onclick = () => {
    const box = $('.shape');
    box.querySelectorAll('i').forEach(x => x.remove());
    for (let i = 0; i < 36; i++) {
      const t = i / 36 * Math.PI * 2;
      const x = 16 * Math.sin(t) ** 3;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const h = document.createElement('i');
      h.textContent = '♥';
      h.style.cssText = `left:${140 + x * 8}px;top:${115 - y * 8}px;--d:${i * .07}s`;
      box.append(h);
    }
    $('.shape b').classList.add('show');
    burst(50);
  };
}
