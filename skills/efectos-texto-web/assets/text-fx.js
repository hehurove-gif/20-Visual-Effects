// 20 efectos de texto sin dependencias. Uso: <h1 data-fx="blur-in">Texto</h1> y este script.
// Se activan una vez al entrar en pantalla. Los que parten el texto esperan texto plano (sin etiquetas dentro).
(function () {
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const POR_PALABRA = ['word-stagger', 'blur-in', 'mask-rise'];
  const POR_LETRA = ['letter-bounce', 'wave', 'letter-flip', 'typewriter'];
  const nodo = (clase, texto) => {
    const n = document.createElement('span');
    n.className = clase;
    if (texto !== undefined) n.textContent = texto;
    return n;
  };

  // Deja una copia legible para lectores de pantalla y oculta las piezas animadas.
  function partir(el, porLetra) {
    const texto = el.textContent.trim().replace(/\s+/g, ' ');
    const visible = nodo('fx-visible');
    visible.setAttribute('aria-hidden', 'true');
    let i = 0;
    texto.split(' ').forEach((palabra, p) => {
      if (p) visible.append(' ');
      const caja = nodo('fx-palabra');
      (porLetra ? [...palabra] : [palabra]).forEach((t) => {
        const pieza = nodo('fx-pieza', t);
        pieza.style.setProperty('--i', i++);
        caja.append(pieza);
      });
      visible.append(caja);
    });
    // Textos largos escriben más rápido para terminar antes de 5 s.
    el.style.setProperty('--paso', Math.min(60, 4500 / Math.max(1, i)) + 'ms');
    el.replaceChildren(nodo('fx-lectores', texto), visible);
  }

  // Cuadro a cuadro durante `ms`; avance va de 0 a 1.
  function animar(ms, pintar) {
    let inicio = null;
    requestAnimationFrame(function paso(t) {
      if (inicio === null) inicio = t;
      const avance = Math.min(1, (t - inicio) / ms);
      pintar(avance);
      if (avance < 1) requestAnimationFrame(paso);
    });
  }

  const CON_JS = {
    scramble(el) {
      const final = el.textContent;
      const signos = 'ABCDEF0123456789#$%&+';
      el.setAttribute('aria-label', final);
      animar(1200, (a) => {
        const fijas = Math.floor(a * final.length);
        el.textContent = [...final].map((c, i) =>
          i < fijas || c === ' ' ? c : signos[Math.floor(Math.random() * signos.length)]).join('');
      });
    },
    'count-up'(el) {
      const final = el.textContent;
      // Solo una cifra: "24/7" o un rango se quedan como están. Formato es-MX: 1,500.75
      const partes = final.match(/^(\D*)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\D*)$/);
      if (!partes) return;
      const [, antes, entero, fraccion = '', despues] = partes;
      const meta = Number(entero.replace(/,/g, '') + fraccion);
      if (!meta) return;
      const decimales = Math.max(0, fraccion.length - 1);
      animar(1600, (a) => {
        el.textContent = a === 1 ? final : antes + (meta * (1 - Math.pow(1 - a, 3))).toLocaleString('es-MX', { minimumFractionDigits: decimales, maximumFractionDigits: decimales }) + despues;
      });
    },
    // data-words="rápido|mejor|fuerte". Una sola vuelta y se queda en la primera.
    'rotating-word'(el) {
      const palabras = (el.dataset.words || '').split('|').filter(Boolean);
      if (!palabras.length) return;
      let i = 0;
      const pausa = Math.min(1400, 4600 / palabras.length); // la vuelta completa no pasa de 5 s
      const id = setInterval(() => {
        i += 1;
        el.textContent = palabras[i % palabras.length];
        el.classList.remove('fx-gira');
        void el.offsetWidth; // reinicia la animación
        el.classList.add('fx-gira');
        if (i >= palabras.length) clearInterval(id);
      }, pausa);
    },
  };

  function preparar(el) {
    const fx = el.dataset.fx;
    if (POR_PALABRA.includes(fx)) partir(el, false);
    if (POR_LETRA.includes(fx)) partir(el, true);
    if (['glitch', 'split-halves'].includes(fx)) el.dataset.text = el.textContent;
  }

  function activar(el) {
    el.classList.add('fx-on');
    if (!quieto && CON_JS[el.dataset.fx]) CON_JS[el.dataset.fx](el);
  }

  const todos = document.querySelectorAll('[data-fx]');
  if (quieto || !('IntersectionObserver' in window)) return; // el texto queda tal cual, sin moverse
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      observador.unobserve(e.target);
      activar(e.target);
    });
  }, { threshold: 0.4 });
  todos.forEach((el) => {
    preparar(el);
    el.classList.add('fx');
    observador.observe(el);
  });
})();
