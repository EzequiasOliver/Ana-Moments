// script.js
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('stars');
  if (!canvas) return console.error('Canvas #stars não encontrado');
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0;
  let stars = [];
  let items = [];
  const MIN_STARS = Math.min(100, Math.floor(window.innerWidth / 10));

  // Caminhos das imagens (coloca na pasta correta!)
  const imageSources = [
    "Img1.jpg", "Img2.jpg", "Img3.jpg", "Img4.jpg", "Img5.jpg",
    "Img6.jpg", "Img7.jpg", "Img8.jpg", "Img9.jpg", "Img10.jpg"
  ];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: MIN_STARS }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2.2 + 0.2,
      speed: Math.random() * 0.5 + 0.05,
      alpha: Math.random()
    }));
  }

  function loadImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      if (/^https?:\/\//i.test(src)) img.crossOrigin = 'anonymous';
      img.onload = () => resolve({ ok: true, img });
      img.onerror = () => resolve({ ok: false });
      img.src = src;
    });
  }

  function drawStars() {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#3a006a');
    gradient.addColorStop(1, '#140028');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'lighter';
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0.05, s.alpha)})`;
      ctx.fill();
      s.y -= s.speed;
      if (s.y < -5) s.y = h + 5;
      s.alpha = 0.4 + 0.6 * Math.abs(Math.sin((Date.now() * 0.001) + s.x));
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawItems() {
    for (const it of items) {
      ctx.save();
      ctx.globalAlpha = it.opacity ?? 0.9;
      ctx.drawImage(it.img, it.x, it.y, it.size, it.size);
      ctx.restore();

      it.y -= it.speed;
      if (it.y + it.size < -10) {
        it.y = h + Math.random() * h;
        it.x = Math.random() * Math.max(w - it.size, 1);
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    drawStars();
    drawItems();
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);

  // Carrega imagens antes de animar
  Promise.all(imageSources.map(loadImage)).then(loaded => {
    loaded.filter(r => r.ok).forEach(r => {
      const size = Math.min(140, 80 + Math.random() * 70);
      items.push({
        img: r.img,
        x: Math.random() * Math.max(w - size, 1),
        y: h + Math.random() * h,
        size,
        speed: 0.25 + Math.random() * 0.5,
        opacity: 0.95
      });
    });
    animate(); // só começa quando tudo está pronto
  });

  // Botão "não"
  const nao = document.getElementById('nao');
  if (nao) {
    nao.addEventListener('mouseover', () => {
      const x = Math.random() * (window.innerWidth - 120);
      const y = Math.random() * (window.innerHeight - 80);
      nao.style.position = 'absolute';
      nao.style.left = `${x}px`;
      nao.style.top = `${y}px`;
    });
  }

  // Botão "Sim"
  const sim = document.getElementById('sim');
  if (sim) {
    sim.addEventListener('click', () => {
      window.open(
        "https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/edit?utm_content=DAGzp_OjxMA&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
        "_blank"
      );
    });
  }

  // Música
  const music = document.getElementById('bgMusic');
  if (music) {
    music.volume = 0.3;
    document.addEventListener('click', () => {
      music.play().catch(() => {});
    }, { once: true });
  }
});