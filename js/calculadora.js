// =========================================================
// Diners Clars · Calculadora d'interès compost
// =========================================================

// 1. Buscamos en la página los elementos que vamos a usar
const formulari = document.getElementById('form-calculadora');
const sortidaAportat = document.getElementById('total-aportat');
const sortidaInteres = document.getElementById('total-interes');
const sortidaFinal = document.getElementById('total-final');

// 2. Formato de euros en catalán (ejemplo: 1.234,56 €)
const euros = new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' });

// 3. Cuando se envía el formulario (botón «Calcula» o tecla Intro)...
formulari.addEventListener('submit', function (event) {

  // 4. ...evitamos que la página se recargue
  event.preventDefault();

  // 5. Leemos los cuatro campos y los convertimos en números
  const inicial = Number(document.getElementById('inicial').value);
  const mensual = Number(document.getElementById('mensual').value);
  const interes = Number(document.getElementById('interes').value) / 100;  // 5 % → 0.05
  const anys = Number(document.getElementById('anys').value);

  // 6. Calculamos año a año, como en el vídeo V2 (100 → 110 → 121)
  let saldo = inicial;
  for (let any = 1; any <= anys; any++) {
    saldo = saldo * (1 + interes) + mensual * 12;
  }

  // 7. Cuánto has puesto tú y cuánto ha aportado el interés
  const aportat = inicial + mensual * 12 * anys;
  const guanyat = saldo - aportat;

  // 8. Escribimos los resultados en la página
  sortidaAportat.textContent = euros.format(aportat);
  sortidaInteres.textContent = euros.format(guanyat);
  sortidaFinal.textContent = euros.format(saldo);
});
