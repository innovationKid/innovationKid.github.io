// Modal handling
document.querySelectorAll('.read-more').forEach(button => {
  button.addEventListener('click', () => {
    const modal = document.getElementById(button.dataset.target);
    modal.style.display = 'block';
  });
});
document.querySelectorAll('.close').forEach(span => {
  span.addEventListener('click', () => {
    span.closest('.modal').style.display = 'none';
  });
});
window.addEventListener('click', e => {
  document.querySelectorAll('.modal').forEach(modal => {
    if (e.target === modal) modal.style.display = 'none';
  });
});

// Animated square rain background
const squareCanvas = document.getElementById('squareCanvas');

if (squareCanvas) {
  const ctx = squareCanvas.getContext('2d');
  const section = squareCanvas.closest('.bg-image-section');
  const columns = [];
  let animationFrameId;

  class SquareColumn {
    constructor(x, height) {
      this.x = x;
      this.sectionHeight = height;
      this.reset();
      this.y = Math.random() * height * -1;
    }

    reset() {
      this.y = -200;
      this.speed = 1.5 + Math.random() * 2.5;
      this.squareSize = 10 + Math.random() * 14;
      this.spacing = this.squareSize * 0.6;
      this.length = 8 + Math.floor(Math.random() * 12);
      this.hasGlint = Math.random() > 0.4;
      this.glintAngle = Math.random() * Math.PI;
      this.glintPulse = Math.random() * 0.05 + 0.02;
    }

    update(height) {
      this.sectionHeight = height;
      this.y += this.speed;

      if (this.hasGlint) {
        this.glintAngle += this.glintPulse;
      }

      if (this.y - (this.length * (this.squareSize + this.spacing)) > height) {
        this.reset();
      }
    }

    draw(height) {
      this.glintAngle += 0.02;

      for (let i = 0; i < this.length; i += 1) {
        const squareY = this.y - (i * (this.squareSize + this.spacing));

        if (squareY < -this.squareSize || squareY > height) continue;

        let alpha = 1 - (i / this.length);
        alpha *= 0.8;
        ctx.lineWidth = 1.5;

        if (i === 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fillRect(this.x, squareY, this.squareSize, this.squareSize);

          if (this.hasGlint) {
            this.drawGlint(this.x + this.squareSize / 2, squareY + this.squareSize / 2, this.squareSize * 1.5);
          }
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.7})`;
          ctx.strokeRect(this.x, squareY, this.squareSize, this.squareSize);

          if (i % 4 === 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.15})`;
            ctx.fillRect(this.x, squareY, this.squareSize, this.squareSize);
          }
        }
      }
    }

    drawGlint(cx, cy, size) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(this.glintAngle);

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 2;
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = 'rgba(255, 255, 255, 1)';
      ctx.arc(0, 0, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function resizeSquareCanvas() {
    const rect = section.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;

    squareCanvas.width = rect.width * pixelRatio;
    squareCanvas.height = rect.height * pixelRatio;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    columns.length = 0;
    const numColumns = Math.ceil(rect.width / 45);

    for (let i = 0; i < numColumns; i += 1) {
      const jitterX = (Math.random() - 0.5) * 20;
      columns.push(new SquareColumn((i * 45) + 20 + jitterX, rect.height));
    }
  }

  function animateSquareRain() {
    const width = squareCanvas.width / (window.devicePixelRatio || 1);
    const height = squareCanvas.height / (window.devicePixelRatio || 1);

    ctx.clearRect(0, 0, width, height);

    columns.forEach(column => {
      column.update(height);
      column.draw(height);
    });

    animationFrameId = requestAnimationFrame(animateSquareRain);
  }

  resizeSquareCanvas();

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animateSquareRain();
  }

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animationFrameId);
    resizeSquareCanvas();

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animateSquareRain();
    }
  });
}

// Filter handling
const filterButtons = document.querySelectorAll('.filter-btn');
const appCards = document.querySelectorAll('.app-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const platform = btn.dataset.platform;

    appCards.forEach(card => {
      const appPlatform = card.dataset.platform;
      if (platform === 'all' || platform === appPlatform || appPlatform === 'both') {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
