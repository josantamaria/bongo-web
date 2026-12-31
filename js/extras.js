// Selector de extras: suma lo que se elige sobre las imágenes y muestra el total.
// La base son las visitas. Los precios son de ejemplo: se cambian solo aquí.
(() => {
  const PRECIO_VISITA_SEMANAL = 360000; // al mes, por cada visita semanal de 3 horas
  const PRECIOS = { 1: 112000, 2: 112000, 3: 30000, 4: 50000, 5: 120000 }; // al mes, por habitación
  const MIN_VISITAS = 1;
  const MAX_VISITAS = 3;

  const raiz = document.getElementById('inicio');
  const elegidos = new Set();
  let visitas = 2;

  const pesos = (n) => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');

  function escribir(selector, texto) {
    raiz.querySelectorAll(selector).forEach((el) => { el.textContent = texto; });
  }

  function pintar() {
    const base = visitas * PRECIO_VISITA_SEMANAL;
    let total = base;
    Object.keys(PRECIOS).forEach((n) => {
      const si = elegidos.has(n);
      if (si) total += PRECIOS[n];
      raiz.classList.toggle('e' + n, si);
      raiz.querySelectorAll(`[data-estado="${n}"]`).forEach((el) => {
        el.classList.toggle('si', si);
        el.classList.toggle('no', !si);
      });
      raiz.querySelectorAll(`[data-extra="${n}"][aria-pressed]`).forEach((el) => {
        el.setAttribute('aria-pressed', String(si));
      });
    });
    escribir('[data-valor="base"]', pesos(base));
    escribir('[data-valor="total"]', pesos(total));
    escribir('[data-valor="vis"]', visitas);
    escribir('[data-valor="visl"]', visitas === 1 ? '1 visita por semana' : visitas + ' visitas por semana');
  }

  raiz.addEventListener('click', (e) => {
    const el = e.target.closest('[data-extra], [data-accion="mas"], [data-accion="menos"]');
    if (!el) return;
    const n = el.dataset.extra;
    if (n) {
      if (!elegidos.delete(n)) elegidos.add(n);
    } else {
      const cambio = el.dataset.accion === 'mas' ? 1 : -1;
      visitas = Math.min(MAX_VISITAS, Math.max(MIN_VISITAS, visitas + cambio));
    }
    raiz.classList.add('ya');
    pintar();
  });

  raiz.classList.add('e0'); // la sala, con las visitas, siempre está en el plan
  Object.keys(PRECIOS).forEach((n) => escribir(`[data-precio="${n}"]`, pesos(PRECIOS[n])));
  pintar();
})();
