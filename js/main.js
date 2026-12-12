// TODO: confirm Hibiscus' WhatsApp number. This is the landline in mobile format and may not have WhatsApp.
const WHATSAPP = '5491127577535';
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Links that fall back to a phone call without JS become WhatsApp links with the message written.
for (const a of document.querySelectorAll('[data-wa]')) {
  a.href = waLink(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
}

// Menu tabs (all panels stay visible without JS).
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab, focus) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) selectTab(tabs[(i + step + tabs.length) % tabs.length], true);
    if (e.key === 'Home') selectTab(tabs[0], true);
    if (e.key === 'End') selectTab(tabs[tabs.length - 1], true);
  });
});
if (tabs.length) selectTab(tabs[0]);

// Hero crossfade: the flower, the flower the tea comes from, the dried tea.
const fade = document.querySelector('[data-fundido]');
if (fade && !reduceMotion) {
  const imgs = [...fade.querySelectorAll('img')];
  let i = 0;
  imgs.forEach((img) => (img.loading = 'eager'));
  imgs[0].classList.add('activa');
  fade.classList.add('listo');
  setInterval(() => {
    if (document.hidden) return;
    imgs[i].classList.remove('activa');
    i = (i + 1) % imgs.length;
    imgs[i].classList.add('activa');
  }, 5600);
}

// Booking form: builds the WhatsApp message live and opens it on submit.
const form = document.getElementById('form-reserva');
const preview = document.getElementById('vista-mensaje');
const error = document.getElementById('error');

function buildMessage({ nombre, personas, dia, horario, lugar }) {
  const parts = ['Hola Hibiscus, quiero reservar una mesa'];
  if (personas) parts.push(`para ${personas} ${personas === '1' ? 'persona' : 'personas'}`);
  if (dia) {
    const fecha = new Date(`${dia}T12:00`).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
    parts.push(`el ${fecha.replace(',', '')}`);
  }
  if (horario) parts.push(`a las ${horario}`);
  if (lugar) parts.push(`en ${lugar}`);
  return parts.join(' ') + '.' + (nombre ? ` Soy ${nombre.trim()}.` : '');
}
console.assert(
  buildMessage({ nombre: 'Ana', personas: '2', dia: '', horario: '17:30', lugar: 'la terraza' }) ===
    'Hola Hibiscus, quiero reservar una mesa para 2 personas a las 17:30 en la terraza. Soy Ana.',
  'buildMessage'
);

if (form) {
  const horario = form.elements.horario;
  horario.add(new Option('Elegí', ''));
  for (let m = 8 * 60; m <= 19 * 60 + 30; m += 30) {
    const t = `${String(Math.floor(m / 60)).padStart(2, '0')}:${m % 60 ? '30' : '00'}`;
    horario.add(new Option(m >= 12 * 60 && m < 16 * 60 ? `${t} (almuerzo)` : t, t));
  }
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  form.elements.dia.min = today.toISOString().slice(0, 10);

  const data = () => Object.fromEntries(new FormData(form));
  const update = () => (preview.value = buildMessage(data()));
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const missing = [...form.querySelectorAll('[required]')].filter((el) => !el.checkValidity());
    for (const el of form.querySelectorAll('[required]')) el.setAttribute('aria-invalid', !el.checkValidity());
    if (missing.length) {
      error.textContent = 'Faltan datos: ' + missing.map((el) => form.querySelector(`label[for="${el.id}"]`).textContent.toLowerCase()).join(', ') + '.';
      missing[0].focus();
      return;
    }
    error.textContent = '';
    window.open(waLink(buildMessage(data())), '_blank', 'noopener');
  });
}

// Section entrances: heading, then text, then the rest, once.
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visto');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  for (const section of document.querySelectorAll('.seccion')) {
    const parts = section.querySelectorAll('h2, .cabeza p, .cabeza .boton, .pestanas, .platos li, .deli-foto, .bajada, .catalogo li, .tile, .cupon, .visitanos-flor, address, .horarios, .resenas');
    parts.forEach((el, i) => {
      el.classList.add('entra');
      el.style.setProperty('--d', `${Math.min(i, 8) * 75}ms`);
      io.observe(el);
    });
  }
}
