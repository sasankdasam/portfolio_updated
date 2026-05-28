/* ═══ SHARED PAGE JS ═══ */

// Canvas particle background
const canvas = document.getElementById('bgCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize(); window.addEventListener('resize', resize);
  const pts = Array.from({length:70}, () => ({
    x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight,
    vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, r:Math.random()*1.5+.3
  }));
  function loop() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pts.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=canvas.width; if(p.x>canvas.width)p.x=0;
      if(p.y<0)p.y=canvas.height; if(p.y>canvas.height)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(0,212,255,0.35)'; ctx.fill();
    });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++) {
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<100){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);
        ctx.strokeStyle=`rgba(0,180,220,${(1-d/100)*0.08})`;ctx.lineWidth=.6;ctx.stroke();}
    }
    requestAnimationFrame(loop);
  }
  loop();
}

// Scroll reveal
document.querySelectorAll('.detail-section, .info-card, .detail-card, .metric, .inner-tl-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});
const io = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if(e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, 60);
    }
  });
}, {threshold: 0.1});
document.querySelectorAll('.detail-section, .info-card, .detail-card, .metric, .inner-tl-item').forEach(el => io.observe(el));
