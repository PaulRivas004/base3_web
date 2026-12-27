// Puntos 3D interactivos que cambian de figura
(() => {
    const c = document.getElementById('c');
    const box = document.getElementById('formas');
    if (!c || !box) return;

    const x = c.getContext('2d');
    const N = 1400;
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const R = () => Math.random();
    const TAU = Math.PI * 2;

    const lineas = E => Array.from({ length: N }, (_, i) => {
        const [a, b] = E[i % E.length];
        const t = R();
        return a.map((v, k) => v + (b[k] - v) * t + (R() - 0.5) * 0.03);
    });

    const tri = () => {
        const V = [[0, -1, 0], [-0.94, 0.6, -0.54], [0.94, 0.6, -0.54], [0, 0.6, 1.08]];
        return lineas([[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]].map(([a, b]) => [V[a], V[b]]));
    };

    const cubo = () => {
        const E = [];
        for (const r of [0.75, 0.38]) {
            const V = [];
            for (const a of [-r, r]) for (const b of [-r, r]) for (const d of [-r, r]) V.push([a, b, d]);
            V.forEach((p, i) => V.slice(i + 1).forEach(q => {
                if (p.filter((v, k) => v !== q[k]).length === 1) E.push([p, q]);
            }));
        }
        return lineas(E);
    };

    const globo = () => Array.from({ length: N }, (_, i) => {
        let la = (R() - 0.5) * Math.PI;
        let lo = R() * TAU;
        if (i % 2) la = (i % 7 - 3) * 0.36;
        else lo = (i / 2 % 12) * TAU / 12;
        return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
    });

    const engrane = () => {
        const P = [];
        for (let k = 0; k < 10; k++) {
            for (const [f, r] of [[0, 0.75], [0.15, 1], [0.45, 1], [0.6, 0.75]]) {
                const q = (k + f) / 10 * TAU;
                P.push([r * Math.cos(q), r * Math.sin(q), 0]);
            }
        }
        const E = [];
        P.forEach((p, i) => E.push([p, P[(i + 1) % P.length]]));
        for (let k = 0; k < 30; k++) {
            const a = k / 30 * TAU;
            const b = (k + 1) / 30 * TAU;
            E.push([[0.32 * Math.cos(a), 0.32 * Math.sin(a), 0], [0.32 * Math.cos(b), 0.32 * Math.sin(b), 0]]);
        }
        return lineas(E);
    };

    const tres = () => {
        const o = document.createElement('canvas');
        o.width = o.height = 200;
        const g = o.getContext('2d');
        g.font = '800 210px Sora,sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('3', 100, 112);
        const d = g.getImageData(0, 0, 200, 200).data;
        const P = [];
        for (let i = 3; i < d.length; i += 4) {
            if (d[i] > 128) P.push([(i >> 2) % 200, Math.floor((i >> 2) / 200)]);
        }
        return Array.from({ length: N }, () => {
            const p = P[R() * P.length | 0];
            return [(p[0] - 100) / 100, (p[1] - 100) / 100, (R() - 0.5) * 0.15];
        });
    };

    const F = [['Base 3', tri], ['Fundadores', tres], ['Sistemas', cubo], ['Web', globo], ['Automatización', engrane]];
    const pts = Array.from({ length: N }, () => [(R() - 0.5) * 5, (R() - 0.5) * 5, (R() - 0.5) * 5]);
    let meta = tri(), actual = 0, ang = 0.4, arr = null, mx = 0, ultimo = performance.now(), visible = true;

    function ir(i) {
        actual = i;
        meta = F[i][1]();
        [...box.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
        ultimo = performance.now();
    }

    F.forEach(([n], i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = n;
        b.onclick = () => ir(i);
        box.append(b);
    });
    ir(0);

    c.onpointerdown = e => { arr = e.clientX; c.setPointerCapture(e.pointerId); };
    c.onpointerup = c.onpointercancel = () => arr = null;
    c.onpointermove = e => {
        if (arr !== null) { ang += (e.clientX - arr) * 0.01; arr = e.clientX; }
        mx = e.offsetX / c.clientWidth - 0.5;
    };
    c.onpointerleave = () => mx = 0;

    new IntersectionObserver(e => visible = e[0].isIntersecting).observe(c);

    function draw(t) {
        requestAnimationFrame(draw);
        if (!visible) return;
        if (!calm && arr === null && t - ultimo > 4500) ir((actual + 1) % F.length);

        const W = c.clientWidth;
        const r = Math.min(devicePixelRatio || 1, 2);
        if (c.width !== Math.round(W * r)) c.width = c.height = Math.round(W * r);

        x.setTransform(r, 0, 0, r, 0, 0);
        x.clearRect(0, 0, W, W);
        x.globalCompositeOperation = 'lighter';

        const a = ang + (calm ? 0 : Math.sin(t / 1800) * 0.45) + mx * 0.8;
        const co = Math.cos(a), se = Math.sin(a);

        pts.forEach((p, i) => {
            const v = calm ? 1 : 0.035 + (i % 50) / 900;
            p.forEach((_, k) => p[k] += (meta[i][k] - p[k]) * v);
            const X = p[0] * co - p[2] * se;
            const Z = p[0] * se + p[2] * co;
            const q = 3.6 / (3.6 + Z);
            x.fillStyle = i % 3 ? '#cfdcff' : '#3d78ff';
            x.globalAlpha = Math.max(0, Math.min(1, q * 0.7));
            x.fillRect(W / 2 + X * q * W * 0.37, W / 2 + p[1] * q * W * 0.37, q * 2.2, q * 2.2);
        });
    }
    requestAnimationFrame(draw);
})();