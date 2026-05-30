/**
 * Hero comet tail — HD particle trail on mouse move
 */
(function () {
    const canvas = document.getElementById('cometCanvas');
    const hero = document.getElementById('home');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let comet = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = -9999;
    let mouseY = -9999;
    let prevMX = -9999;
    let prevMY = -9999;
    let lastMoveSpeed = 0;
    let running = false;
    let animId = null;

    function cometColor(life) {
        if (life > 0.75) {
            const t = (life - 0.75) / 0.25;
            return { r: 255, g: Math.round(175 + 55 * t), b: Math.round(45 + 35 * t), a: life };
        }
        if (life > 0.45) {
            const t = (life - 0.45) / 0.3;
            return {
                r: Math.round(255 - 35 * (1 - t)),
                g: Math.round(225 + 25 * t),
                b: Math.round(80 + 170 * (1 - t)),
                a: life * 0.96
            };
        }
        const t = life / 0.45;
        return {
            r: Math.round(65 + 55 * t),
            g: Math.round(125 + 75 * t),
            b: Math.round(215 + 40 * t),
            a: life * 0.88
        };
    }

    function resize() {
        const rect = hero.getBoundingClientRect();
        width = Math.ceil(rect.width) || window.innerWidth;
        height = Math.ceil(rect.height) || window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.ceil(width * dpr);
        canvas.height = Math.ceil(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (running) draw();
    }

    function emitComet(x, y, dx, dy) {
        const speed = Math.hypot(dx, dy);
        if (speed < 1.2) return;

        const tailX = -dx / speed;
        const tailY = -dy / speed;
        const perpX = -tailY;
        const perpY = tailX;
        const count = Math.min(22, 4 + Math.floor(speed / 1.2));

        for (let i = 0; i < count; i++) {
            const spread = (Math.random() - 0.5) * 1.6;
            const along = Math.random() * 10;
            const burst = 2 + Math.random() * 3 + speed * 0.14;

            comet.push({
                x: x - tailX * along + (Math.random() - 0.5) * 4,
                y: y - tailY * along + (Math.random() - 0.5) * 4,
                vx: tailX * burst + perpX * spread,
                vy: tailY * burst + perpY * spread,
                life: 0.9 + Math.random() * 0.1,
                decay: 0.013 + Math.random() * 0.015,
                size: 0.35 + Math.random() * 0.75,
                glow: 0.5 + Math.random() * 0.4
            });
        }

        if (comet.length > 650) comet.splice(0, comet.length - 650);
    }

    function update() {
        let moveSpeed = 0;

        if (mouseX > 0 && prevMX > 0) {
            const moveX = mouseX - prevMX;
            const moveY = mouseY - prevMY;
            moveSpeed = Math.hypot(moveX, moveY);
            lastMoveSpeed = moveSpeed;
            if (!reducedMotion) emitComet(mouseX, mouseY, moveX, moveY);
        } else {
            lastMoveSpeed *= 0.88;
        }
        prevMX = mouseX;
        prevMY = mouseY;

        comet = comet.filter((c) => c.life > 0.025);
        comet.forEach((c) => {
            c.x += c.vx;
            c.y += c.vy;
            c.vx *= 0.968;
            c.vy *= 0.968;
            c.vy += 0.012;
            c.life -= c.decay;
            c.size *= 0.993;
        });
    }

    function drawCometHead() {
        if (mouseX < 0 || lastMoveSpeed < 1.8) return;

        const headR = 2.5 + Math.min(lastMoveSpeed * 0.22, 6);
        const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, headR * 2.2);
        grad.addColorStop(0, 'rgba(255, 245, 180, 0.85)');
        grad.addColorStop(0.3, 'rgba(255, 195, 90, 0.45)');
        grad.addColorStop(0.6, 'rgba(180, 210, 255, 0.2)');
        grad.addColorStop(1, 'rgba(80, 140, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, headR * 2.2, 0, Math.PI * 2);
        ctx.fill();
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        comet.forEach((c) => {
            const col = cometColor(c.life);
            const alpha = col.a * c.glow;
            const core = Math.max(0.25, c.size * c.life);

            ctx.beginPath();
            ctx.arc(c.x, c.y, core * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${alpha * 0.08})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(c.x, c.y, core * 1.1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${alpha * 0.22})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(c.x, c.y, core, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${Math.min(255, col.r + 25)}, ${Math.min(255, col.g + 18)}, ${col.b}, ${alpha * 0.92})`;
            ctx.fill();
        });

        if (!reducedMotion) drawCometHead();
    }

    function loop() {
        if (!running) return;
        update();
        draw();
        animId = requestAnimationFrame(loop);
    }

    function start() {
        if (running) return;
        running = true;
        loop();
    }

    function stop() {
        running = false;
        if (animId) cancelAnimationFrame(animId);
        ctx.clearRect(0, 0, width, height);
        comet = [];
    }

    function setPointer(clientX, clientY) {
        const rect = hero.getBoundingClientRect();
        mouseX = clientX - rect.left;
        mouseY = clientY - rect.top;
    }

    function clearPointer() {
        mouseX = -9999;
        mouseY = -9999;
        prevMX = -9999;
        prevMY = -9999;
        lastMoveSpeed = 0;
    }

    hero.addEventListener('mousemove', (e) => setPointer(e.clientX, e.clientY));
    hero.addEventListener('mouseleave', clearPointer);
    hero.addEventListener('touchmove', (e) => {
        if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    hero.addEventListener('touchend', clearPointer);

    new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? start() : stop()),
        { threshold: 0.05 }
    ).observe(hero);

    new ResizeObserver(resize).observe(hero);

    function boot() {
        resize();
        if (hero.getBoundingClientRect().bottom > 0) start();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

    window.cometTrail = { resize };
})();
