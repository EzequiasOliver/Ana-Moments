
/* RESET */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --purple: #b24fff;
  --pink: #ff80dc;
  --light: #f6d0ff;
}

/* BODY */
body {
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
  font-family: 'Poppins', sans-serif;
  color: white;

  background:
    radial-gradient(
      circle at 50% 100%,
      #6128a1 0%,
      #31004f 45%,
      #1a002c 100%
    );

  display: flex;
  align-items: center;
  justify-content: center;

  text-align: center;
  overflow: hidden;
  position: relative;
  padding: 25px 18px;
}

/* CANVAS */
#stars {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/* CONTENT */
.content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 650px;
  margin: auto;
}

/* DECORATION */
.decoration {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 4px;
  color: #e9b8ff;
  margin-bottom: 20px;
  text-shadow: 0 0 15px #d45aff;
}

/* TITLE */
h1 {
  font-family: 'Dancing Script', cursive;
  font-size: clamp(42px, 9vw, 72px);
  font-weight: 600;
  line-height: 1.15;
  color: #fff1ff;

  text-shadow:
    0 0 10px #ffb3ff,
    0 0 25px #e05cff,
    0 0 50px #b300ff;

  animation: glow 3s ease-in-out infinite alternate;
}

h1 span {
  display: block;
  color: #ffb8f1;
}

/* DIVIDER */
.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 24px auto;
  color: #ffb8f1;
  font-size: 20px;
}

.divider span {
  width: 65px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    #e879ff,
    transparent
  );
}

/* MESSAGE */
.message {
  max-width: 540px;
  margin: 0 auto;
  padding: 0 8px;

  font-size: clamp(13px, 3.5vw, 16px);
  line-height: 1.9;
  font-weight: 400;
  color: #f1defb;
}

/* SUBTITLE */
h2 {
  font-size: clamp(17px, 4vw, 21px);
  font-weight: 500;
  margin-top: 35px;
  color: #ffe0ff;
  text-shadow: 0 0 15px #c54aff;
}

.subtitle {
  font-size: 13px;
  color: #d8b9e8;
  margin-top: 8px;
}

/* BUTTONS */
.button-container {
  margin-top: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  min-height: 55px;
  position: relative;
}

.button {
  border: none;
  outline: none;
  padding: 13px 32px;
  border-radius: 50px;

  font-family: 'Poppins', sans-serif;
  font-size: 15px;
  font-weight: 600;

  color: white;
  cursor: pointer;
  touch-action: manipulation;

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.button:focus-visible {
  outline: 2px solid white;
  outline-offset: 4px;
}

/* YES */
.yes {
  background: linear-gradient(135deg, #ff80dc, #a832e8);
  box-shadow: 0 0 20px rgba(218, 94, 255, 0.4);
}

.yes:hover {
  transform: scale(1.09);
  box-shadow: 0 0 30px rgba(255, 128, 220, 0.7);
}


// =====================================
// BOTÃO NÃO - VERSÃO CORRIGIDA
// =====================================

const nao = document.getElementById('nao');

function moveNoButton() {
  if (!nao) return;

  const margin = 15;

  const buttonWidth = nao.offsetWidth;
  const buttonHeight = nao.offsetHeight;

  const maxX = Math.max(
    margin,
    window.innerWidth - buttonWidth - margin
  );

  const maxY = Math.max(
    margin,
    window.innerHeight - buttonHeight - margin
  );

  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);

  nao.style.position = 'fixed';
  nao.style.left = `${x}px`;
  nao.style.top = `${y}px`;
  nao.style.zIndex = '100';
}

if (nao) {
  nao.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') {
      moveNoButton();
    }
  });

  nao.addEventListener('touchstart', event => {
    event.preventDefault();
    moveNoButton();
  }, { passive: false });

  nao.addEventListener('click', event => {
    event.preventDefault();
    moveNoButton();
  });
}


/* FOOTER */
.footer {
  margin-top: 45px;
  font-size: 11px;
  letter-spacing: 1px;
  color: #c6a2d8;
}

/* ANIMATIONS */
@keyframes glow {
  from {
    text-shadow:
      0 0 10px #ffb3ff,
      0 0 20px #e05cff;
  }

  to {
    text-shadow:
      0 0 20px #ffd4ff,
      0 0 45px #d000ff,
      0 0 70px #9000ff;
  }
}

.fade-in {
  opacity: 0;
  transform: translateY(18px);
  animation: fadeIn 1.2s ease forwards;
}

.delay-1 {
  animation-delay: 0.4s;
}

.delay-2 {
  animation-delay: 0.8s;
}

.delay-3 {
  animation-delay: 1.2s;
}

.delay-4 {
  animation-delay: 1.6s;
}

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* MOBILE */
@media (max-width: 480px) {
  body {
    padding: 22px 17px;
  }

  .decoration {
    font-size: 9px;
    letter-spacing: 3px;
  }

  .divider {
    margin: 18px auto;
  }

  .divider span {
    width: 45px;
  }

  h2 {
    margin-top: 28px;
  }

  .button-container {
    gap: 13px;
  }

  .button {
    padding: 12px 25px;
    font-size: 14px;
  }

  .footer {
    margin-top: 35px;
  }
}

/* REDUZ MOVIMENTO PARA QUEM PREFERIR */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
