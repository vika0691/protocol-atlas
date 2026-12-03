// Progressive enhancement: no changes to app.js or data.js.
(() => {
    'use strict';
    const content = document.querySelector('#content');
    if (!content)
        return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => { };
    let hero = null;
    let observer;
    const seen = new WeakSet();
    function particles(host) {
        const canvas = document.createElement('canvas');
        canvas.className = 'atlas-particles';
        canvas.setAttribute('aria-hidden', 'true');
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return () => { };
        host.prepend(canvas);
        let width, height, points = [], frame = 0, visible = true;
        let pointer = null, last = 0;
        function resize() {
            width = host.clientWidth;
            height = host.clientHeight;
            const dpr = Math.min(devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, width * dpr);
            canvas.height = Math.max(1, height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            points = Array.from({ length: width < 600 ? 42 : 85 }, () => ({
                x: Math.random() * width, y: Math.random() * height,
                vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32,
                r: .6 + Math.random() * 1.5
            }));
        }
        function draw(time) {
            frame = 0;
            if (!visible || document.hidden || motion.matches)
                return;
            const dt = last ? Math.min((time - last) / 16.67, 2) : 1;
            last = time;
            ctx.clearRect(0, 0, width, height);
            for (const p of points) {
                p.x = (p.x + p.vx * dt + width) % width;
                p.y = (p.y + p.vy * dt + height) % height;
            }
            for (let i = 0; i < points.length; i++) {
                const p = points[i];
                for (let j = i + 1; j < points.length; j++) {
                    const q = points[j], d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d > 115)
                        continue;
                    ctx.strokeStyle = `rgba(145,181,216,${.22 * (1 - d / 115)})`;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
                if (pointer) {
                    const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
                    if (d < 150) {
                        ctx.strokeStyle = `rgba(216,195,160,${.35 * (1 - d / 150)})`;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }
                ctx.fillStyle = i % 5 === 0 ? '#d8c3a0' : '#91b5d8';
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            frame = requestAnimationFrame(draw);
        }
        function sync() {
            if (frame)
                cancelAnimationFrame(frame);
            frame = 0;
            last = 0;
            if (visible && !document.hidden && !motion.matches)
                frame = requestAnimationFrame(draw);
        }
        function move(e) {
            const rect = host.getBoundingClientRect();
            pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }
        function leave() { pointer = null; }
        const ro = new ResizeObserver(resize);
        ro.observe(host);
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
        io.observe(host);
        host.addEventListener('pointermove', move);
        host.addEventListener('pointerleave', leave);
        document.addEventListener('visibilitychange', sync);
        resize();
        sync();
        return () => {
            cancelAnimationFrame(frame);
            ro.disconnect();
            io.disconnect();
            host.removeEventListener('pointermove', move);
            host.removeEventListener('pointerleave', leave);
            document.removeEventListener('visibilitychange', sync);
            canvas.remove();
        };
    }
    function refresh() {
        const next = content.querySelector('.hero');
        if (next !== hero) {
            cleanup();
            hero = next;
            cleanup = hero && !motion.matches && window.ResizeObserver && window.IntersectionObserver
                ? particles(hero) : () => { };
        }
        if (!observer || motion.matches)
            return;
        content.querySelectorAll('.card').forEach((card, index) => {
            if (seen.has(card))
                return;
            seen.add(card);
            card.style.setProperty('--atlas-delay', `${(index % 3) * 65}ms`);
            card.classList.add('atlas-pending');
            observer.observe(card);
        });
    }
    if (window.IntersectionObserver) {
        observer = new IntersectionObserver(entries => {
            entries.forEach(({ target, isIntersecting }) => {
                if (!isIntersecting)
                    return;
                target.classList.remove('atlas-pending');
                target.classList.add('atlas-visible');
                observer.unobserve(target);
            });
        }, { threshold: .08 });
    }
    new MutationObserver(refresh).observe(content, { childList: true, subtree: true });
    window.addEventListener('hashchange', () => {
        content.classList.remove('atlas-page-enter');
        void content.offsetWidth;
        content.classList.add('atlas-page-enter');
    });
    motion.addEventListener('change', () => {
        cleanup();
        cleanup = () => { };
        hero = null;
        if (motion.matches)
            content.querySelectorAll('.atlas-pending').forEach(card => {
                card.classList.remove('atlas-pending');
                observer?.unobserve(card);
            });
        refresh();
    });
    refresh();
})();
