// Abre la casa y muestra cada habitación.
// El aspecto lo controla el CSS según las clases de #inicio:
//   "in" = casa abierta, "z z0".."z z5" = habitación a la vista.
(() => {
  const raiz = document.getElementById('inicio');
  const escena = raiz.querySelector('.sg');
  const CUARTOS = 6;
  const ESPERA_TECHO = 1500; // ms que tarda en levantarse el techo

  let abierta = false;
  let cuarto = -1;
  let reloj;

  function pintar() {
    raiz.className = 'r' + (abierta ? ' in' : '') + (cuarto >= 0 ? ` z z${cuarto}` : '');
  }

  function mostrar(n) {
    cuarto = n;
    pintar();
    // En celular, deja la habitación a la vista.
    if (window.innerWidth <= 860) escena.scrollIntoView({ block: 'start' });
  }

  function irA(n) {
    clearTimeout(reloj);
    if (abierta) return mostrar(n);
    abierta = true;
    pintar();
    reloj = setTimeout(() => mostrar(n), ESPERA_TECHO);
  }

  function verCasa() {
    clearTimeout(reloj);
    abierta = true;
    cuarto = -1;
    pintar();
  }

  const acciones = {
    casa: verCasa,
    anterior: () => irA((cuarto + CUARTOS - 1) % CUARTOS),
    siguiente: () => irA((cuarto + 1) % CUARTOS),
  };

  raiz.addEventListener('click', (e) => {
    const el = e.target.closest('[data-cuarto], [data-accion]');
    if (!el) return;
    if (el.dataset.cuarto !== undefined) irA(Number(el.dataset.cuarto));
    else acciones[el.dataset.accion]();
  });
})();
