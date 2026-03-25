const TOTAL = document.querySelectorAll('.slide').length || 10;
let cur = 1, busy = false;
let releaseTimer = null;

function goTo(n, dir) {
  if (busy || n === cur || n < 1 || n > TOTAL) return;
  const prev = document.getElementById('s' + cur);
  const next = document.getElementById('s' + n);
  if (!prev || !next) return;

  busy = true;
  prev.classList.remove('out', 'out-left', 'out-right');
  next.classList.remove('out', 'out-left', 'out-right');
  prev.classList.remove('active');
  prev.classList.add(dir > 0 ? 'out-left' : 'out-right');
  next.style.transform = (dir > 0 ? 'translateX(50px)' : 'translateX(-50px)');
  next.style.opacity = '0';
  next.getBoundingClientRect();
  next.style.transition = 'opacity .45s ease, transform .45s ease';
  next.style.transform = 'none';
  next.style.opacity = '1';
  next.classList.add('active');

  const release = () => {
    if (!busy) return;
    prev.classList.remove('out', 'out-left', 'out-right');
    prev.style.transform = '';
    next.style.transition = '';
    next.style.transform = '';
    next.style.opacity = '';
    busy = false;
  };
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(release, 520);

  cur = n;
  update();
}

function fwd() { goTo(cur + 1, 1); }
function bwd() { goTo(cur - 1, -1); }

function update() {
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('on', i + 1 === cur));
  document.getElementById('prog').style.width = ((cur - 1) / (TOTAL - 1) * 100) + '%';
}

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); fwd(); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); bwd(); }
  if (e.key === 'Backspace' || (e.altKey && e.key === 'ArrowLeft')) { e.preventDefault(); bwd(); }
});

let tx = 0;
document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => {
  const d = tx - e.changedTouches[0].clientX;
  if (Math.abs(d) > 45) d > 0 ? fwd() : bwd();
});

let wt;
document.addEventListener('wheel', e => {
  e.preventDefault();
  const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (Math.abs(delta) < 10) return;
  clearTimeout(wt);
  wt = setTimeout(() => { delta > 0 ? fwd() : bwd(); }, 60);
}, { passive: false });

document.addEventListener('DOMContentLoaded', () => {
  const dc = document.getElementById('dots');
  for (let i = 1; i <= TOTAL; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 1 ? ' on' : '');
    d.onclick = () => goTo(i, i > cur ? 1 : -1);
    dc.appendChild(d);
  }
  document.getElementById('s1').classList.add('active');
  document.getElementById('prog').style.width = '0%';
});
