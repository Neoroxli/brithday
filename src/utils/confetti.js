/**
 * confetti.js
 * HTML5 Canvas API — Sistem partikel konfeti bertema pastel:
 * ungu muda, pink pastel, krem, dan emas lembut.
 */

const PASTEL_CONFETTI_COLORS = [
  '#C4B5FD', // Ungu muda (lavender-400)
  '#A78BFA', // Ungu lilac (lavender-500)
  '#DDD6FE', // Ungu pastel lembut (lavender-300)
  '#F9A8D4', // Pink pastel
  '#FBCFE8', // Pink pastel muda
  '#FEF3C7', // Krem pastel
  '#FDF6E3', // Krem mutiara
  '#FDE68A', // Emas lembut
  '#FCD34D', // Emas pastel hangat
];

const HEART_CONFETTI_COLORS = [
  '#F9A8D4', // Pink pastel
  '#F472B6', // Pink cerah lembut
  '#C4B5FD', // Ungu muda
  '#A78BFA', // Ungu lilac
  '#FEF3C7', // Krem
  '#FDE68A', // Emas lembut
];

let activeRafId = null;

function drawHeart(ctx, x, y, size) {
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y - s * 0.1, x - s, y - s * 0.1, x - s, y + s * 0.3);
  ctx.bezierCurveTo(x - s, y + s * 0.7, x, y + s * 1.1, x, y + s * 1.3);
  ctx.bezierCurveTo(x, y + s * 1.1, x + s, y + s * 0.7, x + s, y + s * 0.3);
  ctx.bezierCurveTo(x + s, y - s * 0.1, x, y - s * 0.1, x, y + s * 0.3);
  ctx.closePath();
}

function drawParticle(ctx, p) {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);
  ctx.fillStyle = p.color;

  if (p.shape === 'heart') {
    drawHeart(ctx, 0, 0, p.size);
    ctx.fill();
  } else if (p.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62);
  }

  ctx.restore();
}

function syncCanvasSize(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.offsetWidth || 430;
  const height = rect.height || canvas.offsetHeight || window.innerHeight;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  return { width, height };
}

/**
 * Efek ledakan konfeti dari titik tengah atas layar.
 * @param {HTMLCanvasElement} canvas
 * @param {object} options
 * @param {number} [options.count=110]
 * @param {'square'|'heart'|'mixed'} [options.shape='mixed']
 * @param {number} [options.originYRatio=0.38]
 */
export function triggerConfettiBurst(
  canvas,
  { count = 110, shape = 'mixed', originYRatio = 0.38 } = {}
) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const { width, height } = syncCanvasSize(canvas);

  const colors = shape === 'heart' ? HEART_CONFETTI_COLORS : PASTEL_CONFETTI_COLORS;
  const cx = width / 2;
  const cy = height * originYRatio;

  const shapesPool = ['square', 'circle', 'square'];

  const particles = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3.5 + Math.random() * 8.5;
    const resolvedShape =
      shape === 'mixed'
        ? shapesPool[Math.floor(Math.random() * shapesPool.length)]
        : shape;

    return {
      x: cx + (Math.random() - 0.5) * 24,
      y: cy + (Math.random() - 0.5) * 24,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4.5,
      gravity: 0.22 + Math.random() * 0.08,
      drag: 0.985,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      size: 7 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 1,
      shape: resolvedShape,
    };
  });

  if (activeRafId) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }

  let frame = 0;
  const maxFrames = 130;

  function animate() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;

      if (frame > maxFrames * 0.65) {
        p.opacity = Math.max(0, 1 - (frame - maxFrames * 0.65) / (maxFrames * 0.35));
      }

      drawParticle(ctx, p);
    });

    if (frame < maxFrames) {
      activeRafId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      activeRafId = null;
    }
  }

  activeRafId = requestAnimationFrame(animate);

  return () => {
    if (activeRafId) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

/**
 * Efek hujan konfeti lembut dari bagian atas layar.
 */
export function triggerConfettiRain(
  canvas,
  { count = 90, duration = 3200, shape = 'mixed' } = {}
) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const { width, height } = syncCanvasSize(canvas);

  const colors = shape === 'heart' ? HEART_CONFETTI_COLORS : PASTEL_CONFETTI_COLORS;
  const shapesPool = ['square', 'circle', 'square'];

  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: -15 - Math.random() * (height * 0.25),
    vx: (Math.random() - 0.5) * 2.5,
    vy: 2.2 + Math.random() * 3.2,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 7,
    size: 6 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 1,
    shape:
      shape === 'mixed'
        ? shapesPool[Math.floor(Math.random() * shapesPool.length)]
        : shape,
  }));

  if (activeRafId) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }

  let startTime = null;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx + Math.sin(elapsed * 0.004 + p.rotation) * 0.4;
      p.y += p.vy;
      p.vy += 0.04;
      p.rotation += p.rotationSpeed;

      if (elapsed > duration * 0.7) {
        p.opacity = Math.max(0, 1 - (elapsed - duration * 0.7) / (duration * 0.3));
      }

      drawParticle(ctx, p);
    });

    if (elapsed < duration) {
      activeRafId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      activeRafId = null;
    }
  }

  activeRafId = requestAnimationFrame(animate);

  return () => {
    if (activeRafId) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}
