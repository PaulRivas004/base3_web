const S = [
    ['Sistemas', 'Facturación electrónica (DTE), inventario con Kardex, cuentas por cobrar, ventas y reportes para ordenar tu operación.'],
    ['Plataformas web', 'Sitios y aplicaciones modernas, rápidas y adaptadas a móviles para atender a tus clientes en línea.'],
    ['Automatización', 'Menos tareas repetidas, extracción automática de datos y menos errores de digitación.'],
    ['Soluciones a la medida', 'Diseñamos y programamos desde cero según la forma en que trabaja tu negocio.']
];

const st = document.getElementById('stack');
const info = document.getElementById('info');

function pick(i) {
    [...st.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    const num = String(i + 1).padStart(2, '0');
    const total = String(S.length).padStart(2, '0');
    info.innerHTML = `<span class="info-counter">${num} / ${total}</span><h3>${S[i][0]}</h3><p>${S[i][1]}</p>`;
}

if (st && info) {
    S.forEach((s, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = s[0];
        b.onclick = () => pick(i);
        st.append(b);
    });
    pick(0);
}

// Control de sonido del video corporativo
const vid = document.querySelector('.hero-video');
const btnMute = document.getElementById('btnMute');
if (vid && btnMute) {
    btnMute.addEventListener('click', () => {
        vid.muted = !vid.muted;
        btnMute.textContent = vid.muted ? 'Activar sonido' : 'Silenciar';
    });
}

// Preselección de plan de PR SYSTEM en el formulario
document.querySelectorAll('[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
        const plan = btn.getAttribute('data-plan');
        const chip = document.querySelector('input[name="s[]"][value="PR SYSTEM"]');
        const msg = document.getElementById('mensaje');
        if (chip) chip.checked = true;
        if (msg) msg.value = `Hola Base 3 Technology, me interesa cotizar ${plan}.`;
    });
});

// Formulario de contacto
const f = document.getElementById('f');
const estado = document.getElementById('estado');

if (f) {
    f.addEventListener('submit', async e => {
        e.preventDefault();
        const d = new FormData(f);
        if (e.submitter?.value === 'wa') {
            const interes = d.getAll('s[]').join(', ') || 'conversar';
            const t = `Hola, soy ${d.get('nombre')} (${d.get('contacto')}). Me interesa: ${interes}. ${d.get('mensaje')}`;
            window.open('https://wa.me/50369849115?text=' + encodeURIComponent(t), '_blank', 'noopener');
            return;
        }
        estado.textContent = 'Enviando…';
        try {
            const r = await fetch(f.action, { method: 'POST', body: d });
            const j = await r.json();
            if (!j.ok) throw 0;
            f.reset();
            estado.textContent = 'Mensaje enviado. Te responderemos pronto.';
        } catch {
            estado.textContent = 'No se pudo enviar. Usá WhatsApp o escribí a info@base3sv.com.';
        }
    });
}

// Año dinámico en footer
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();

// Menú móvil
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('navLinks');
if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}