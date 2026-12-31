// Recorrido por la casa: se abre la puerta y se pasa de una habitación a otra.
// El aspecto lo controla el CSS según las clases de #inicio:
//   "in" = ya se entró, "z z0".."z z5" = habitación a la vista,
//   "ya" = ya se abrió la puerta una vez o se eligió algo: se muestra el total.
(() => {
  const raiz = document.getElementById('inicio');
  const escena = raiz.querySelector('.sg');
  const CUARTOS = 6;
  const ESPERA_ENTRADA = 1000; // ms que tarda en abrirse la puerta de la calle

  let adentro = false;
  let cuarto = -1;
  let reloj;

  function pintar() {
    raiz.classList.toggle('in', adentro);
    raiz.classList.toggle('z', cuarto >= 0);
    for (let n = 0; n < CUARTOS; n++) raiz.classList.toggle('z' + n, n === cuarto);
  }

  function mostrar(n) {
    adentro = true;
    cuarto = n;
    raiz.classList.add('ya'); // desde aquí se ve la barra con el total
    pintar();
    // En celular, deja la habitación a la vista.
    if (window.innerWidth <= 860) escena.scrollIntoView({ block: 'start' });
  }

  function irA(n) {
    clearTimeout(reloj);
    if (adentro) return mostrar(n);
    adentro = true;
    pintar();
    reloj = setTimeout(() => mostrar(n), ESPERA_ENTRADA);
  }

  // Entra por la sala o, si ya se está adentro, vuelve a la entrada.
  function entrarOSalir() {
    if (!adentro) return irA(0);
    clearTimeout(reloj);
    adentro = false;
    cuarto = -1;
    pintar();
  }

  const acciones = {
    casa: entrarOSalir,
    anterior: () => irA((cuarto + CUARTOS - 1) % CUARTOS),
    siguiente: () => irA((cuarto + 1) % CUARTOS),
  };

  raiz.addEventListener('click', (e) => {
    const el = e.target.closest('[data-cuarto], [data-accion]');
    if (!el) return;
    if (el.dataset.cuarto !== undefined) irA(Number(el.dataset.cuarto));
    else acciones[el.dataset.accion]?.(); // "mas" y "menos" son de extras.js
  });
})();
