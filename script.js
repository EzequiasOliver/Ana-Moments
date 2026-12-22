
document.addEventListener('DOMContentLoaded', () => {

  // =====================================
  // CONFIGURAÇÕES
  // =====================================

  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let stars = [];
  let photos = [];

  const imageSources = [
    'Img1.jpg',
    'Img2.jpg',
    'Img3.jpg',
    'Img4.jpg',
    'Img5.jpg',
    'Img6.jpg',
    'Img7.jpg',
    'Img8.jpg',
    'Img9.jpg',
    'Img10.jpg'
  ];

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // =====================================
  // TAMANHO DA TELA
  // =====================================

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const amount = Math.min(
      140,
      Math.max(55, Math.floor(width / 7))
    );

    stars = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.3,
      speed: Math.random() * 0.35 + 0.08,
      alpha: Math.random()
    }));
  }

  window.addEventListener('resize', resize);
  resize();

  // =====================================
  // CARREGAR FOTOGRAFIAS
  // =====================================

  function loadImage(src) {
    return new Promise(resolve => {
      const img = new Image();

      img.onload = () => resolve(img);
      img.onerror = () => {
        console.warn('Não foi possível carregar:', src);
        resolve(null);
      };

      img.src = src;
    });
  }

  function preparePhotos(images) {
    images.filter(Boolean).forEach(img => {

      const size = Math.min(
        window.innerWidth < 600 ? 85 : 125,
        75 + Math.random() * 45
      );

      photos.push({
        img,
        x: Math.random() * Math.max(width - size, 1),
        y: Math.random() * height * 2,
        size,
        speed: 0.18 + Math.random() * 0.35,
        opacity: 0.24 + Math.random() * 0.13
      });

    });
  }

  // =====================================
  // DESENHAR ESTRELAS
  // =====================================

  function drawStars() {

    const gradient = ctx.createLinearGradient(
      0, 0, width, height
    );

    gradient.addColorStop(0, '#3a006a');
    gradient.addColorStop(1, '#140028');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    for (const star of stars) {

      star.alpha = reducedMotion
        ? 0.8
        : 0.25 + 0.75 *
          Math.abs(Math.sin(Date.now() * 0.001 + star.x));

      ctx.beginPath();

      ctx.arc(
        star.x,
        star.y,
        star.size,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(255,255,255,${star.alpha})`;

      ctx.shadowBlur = 8;
      ctx.shadowColor = '#e9b8ff';

      ctx.fill();

      ctx.shadowBlur = 0;

      if (!reducedMotion) {
        star.y -= star.speed;

        if (star.y < -5) {
          star.y = height + 5;
          star.x = Math.random() * width;
        }
      }
    }
  }

  // =====================================
  // DESENHAR FOTOGRAFIAS
  // =====================================

  function drawPhotos() {

    for (const photo of photos) {

      ctx.save();

      ctx.globalAlpha = photo.opacity;

      const img = photo.img;
      const size = photo.size;

      const crop = Math.min(img.width, img.height);
      const sx = (img.width - crop) / 2;
      const sy = (img.height - crop) / 2;

      ctx.drawImage(
        img,
        sx, sy, crop, crop,
        photo.x, photo.y, size, size
      );

      ctx.restore();

      if (!reducedMotion) {
        photo.y -= photo.speed;

        if (photo.y + size < -10) {
          photo.y = height + Math.random() * height;
          photo.x = Math.random() *
            Math.max(width - size, 1);
        }
      }
    }
  }

  // =====================================
  // ANIMAÇÃO
  // =====================================

  function animate() {

    ctx.clearRect(0, 0, width, height);

    drawStars();
    drawPhotos();

    if (!reducedMotion) {
      requestAnimationFrame(animate);
    }
  }

  // =====================================
  // BOTÃO NÃO - FUGITIVO
  // =====================================

  const nao = document.getElementById('nao');

  function moveNoButton() {

    if (!nao) return;

    const margin = 15;

    const buttonWidth = nao.offsetWidth;
    const buttonHeight = nao.offsetHeight;

    // Calcula os limites reais da tela.
    const maxX = Math.max(
      margin,
      window.innerWidth - buttonWidth - margin
    );

    const maxY = Math.max(
      margin,
      window.innerHeight - buttonHeight - margin
    );

    // Escolhe uma posição dentro da tela.
    const x = Math.round(
      margin + Math.random() * (maxX - margin)
    );

    const y = Math.round(
      margin + Math.random() * (maxY - margin)
    );

    nao.style.position = 'fixed';
    nao.style.left = `${x}px`;
    nao.style.top = `${y}px`;
    nao.style.zIndex = '100';
    nao.style.margin = '0';
  }

  if (nao) {

    // Computador: foge quando o mouse se aproxima.
    nao.addEventListener('pointerenter', event => {

      if (event.pointerType === 'mouse') {
        moveNoButton();
      }

    });

    // Celular: foge quando a pessoa tenta tocar.
    nao.addEventListener('touchstart', event => {

      event.preventDefault();
      moveNoButton();

    }, { passive: false });

    // Evita que o clique consiga selecionar o Não.
    nao.addEventListener('click', event => {

      event.preventDefault();
      moveNoButton();

    });

  }

  // =====================================
  // BOTÃO SIM - SURPRESA
  // =====================================

  const sim = document.getElementById('sim');

  if (sim) {

    sim.addEventListener('click', () => {

      const canvaLink =
        'https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/view';

      const opened = window.open(
        canvaLink,
        '_blank',
        'noopener,noreferrer'
      );

      // Alternativa caso o navegador bloqueie a nova aba.
      if (!opened) {
        window.location.href = canvaLink;
      }

    });

  }

  // =====================================
  // INICIAR TUDO
  // =====================================

  Promise.all(
    imageSources.map(loadImage)
  ).then(images => {

    preparePhotos(images);
    animate();

  });

});
