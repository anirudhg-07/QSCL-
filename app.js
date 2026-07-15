/* ============================================
   QSCL — app.js  (PDF-matching version)
============================================ */

/* 1. Navbar scroll */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* 2. Hamburger */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const s = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      s[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      s[1].style.opacity = '0';
      s[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else { s[0].style.transform=s[2].style.transform=''; s[1].style.opacity=''; }
  });
}

/* 3. Scroll reveal */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el => revealObs.observe(el));

/* 4. Hero mesh canvas — animated dot-line network */
function initMesh(canvasId, opts) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const o = Object.assign({ dotColor: 'rgba(79,70,229,', lineColor: 'rgba(79,70,229,', count: 60, dotAlpha: 0.18, lineAlpha: 0.06, speed: 0.3, maxDist: 120 }, opts);

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  window.addEventListener('resize', resize);
  resize();

  const particles = Array.from({ length: o.count }, () => ({
    x: Math.random() * (W||1440),
    y: Math.random() * (H||900),
    vx: (Math.random() - 0.5) * o.speed,
    vy: (Math.random() - 0.5) * o.speed,
    r: Math.random() * 1.8 + 0.5,
    a: Math.random() * o.dotAlpha + 0.05,
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < o.maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = o.lineColor + (o.lineAlpha * (1 - d / o.maxDist)) + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = o.dotColor + p.a + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* Init all canvases */
initMesh('meshCanvas',   { count: 90, dotAlpha: 0.2, lineAlpha: 0.07, speed: 0.28, maxDist: 130 });
initMesh('miniMeshCanvas',{ count: 30, dotAlpha: 0.15, lineAlpha: 0.05, speed: 0.2, maxDist: 90 });
initMesh('fdMeshCanvas', { count: 30, dotAlpha: 0.12, lineAlpha: 0.04, speed: 0.2, maxDist: 90 });

/* 5. QS Section canvas */
function initWave(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, t = 0;
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  window.addEventListener('resize', resize); resize();
  function draw() {
    ctx.clearRect(0, 0, W, H); t += 0.006;
    [
      { amp:50, freq:0.007, ph:0,   color:'rgba(79,70,229,0.09)', y:0.4 },
      { amp:35, freq:0.011, ph:1.3, color:'rgba(99,102,241,0.07)', y:0.52 },
      { amp:25, freq:0.005, ph:0.7, color:'rgba(37,99,235,0.06)',  y:0.62 },
    ].forEach(w => {
      ctx.beginPath();
      const bY = H * w.y;
      ctx.moveTo(0, bY);
      for (let x = 0; x <= W; x += 2) {
        const y = bY + Math.sin(x * w.freq + t + w.ph) * w.amp
                     + Math.sin(x * w.freq * 0.5 + t * 1.2 + w.ph) * w.amp * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fillStyle = w.color; ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}
initWave('qsCanvas');
initWave('qrCanvas');

/* 6. Parallax on hero shapes */
const qs1 = document.querySelector('.qs-s1');
const qs2 = document.querySelector('.qs-s2');
const qs3 = document.querySelector('.qs-s3');
const qst = document.querySelector('.qs-t1');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (qs1) qs1.style.transform = `translateY(${y * 0.12}px)`;
  if (qs2) qs2.style.transform = `translateY(${-y * 0.08}px)`;
  if (qs3) qs3.style.transform = `translateY(${y * 0.06}px)`;
  /* Hero fade */
  const hc = document.querySelector('.hero-content');
  if (hc) { hc.style.opacity = Math.max(0, 1 - y / 600); hc.style.transform = `translateY(${y * 0.1}px)`; }
});

/* 7. Card tilt */
document.querySelectorAll('.bcard,.fd-card,.app-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const tx = (((e.clientY - r.top) / r.height) - 0.5) * 6;
    const ty = (((e.clientX - r.left) / r.width) - 0.5) * -6;
    card.style.transform = `translateY(-4px) rotateX(${tx}deg) rotateY(${ty}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.3s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* 8. Ripple */
const rs = document.createElement('style');
rs.textContent = '@keyframes rpl { to { transform:scale(4); opacity:0; } }';
document.head.appendChild(rs);
document.querySelectorAll('.btn-hero,.btn-cta').forEach(btn => {
  btn.addEventListener('click', e => {
    const r = btn.getBoundingClientRect();
    const rpl = document.createElement('span');
    Object.assign(rpl.style, { position:'absolute', borderRadius:'50%', background:'rgba(255,255,255,0.3)', width:'80px', height:'80px', left:`${e.clientX-r.left-40}px`, top:`${e.clientY-r.top-40}px`, transform:'scale(0)', animation:'rpl 0.55s ease-out forwards', pointerEvents:'none' });
    btn.style.position='relative'; btn.style.overflow='hidden';
    btn.appendChild(rpl); setTimeout(() => rpl.remove(), 600);
  });
});

/* 9. Newsletter */
const gsForm = document.getElementById('gsForm');
if (gsForm) {
  gsForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = gsForm.querySelector('button');
    btn.textContent = 'SUBSCRIBED!';
    btn.style.background = '#16A34A';
    setTimeout(() => { btn.textContent = 'SUBSCRIBE'; btn.style.background = ''; gsForm.reset(); }, 3000);
  });
}

console.log('%cQSCL — Quantum-Safe Communication Layer', 'color:#4F46E5;font-size:16px;font-weight:900;');
