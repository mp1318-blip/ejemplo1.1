const formViaje = document.getElementById("formViaje");
const destinoSelect = document.getElementById("destinoSelect");
const viajerosInput = document.getElementById("viajeros");
const nochesInput = document.getElementById("noches");
const textoResumen = document.getElementById("textoResumen");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const tarjetas = document.querySelectorAll(".tarjeta");
const botonesElegir = document.querySelectorAll(".btn-elegir");

function actualizarResumen() {
  const [nombre, precioBase] = destinoSelect.value.split("|");
  const viajeros = Math.max(1, parseInt(viajerosInput.value, 10) || 1);
  const noches = Math.max(1, parseInt(nochesInput.value, 10) || 1);
  const estimado = Math.round(Number(precioBase) * viajeros * (noches / 3));

  textoResumen.textContent =
    `Destino: ${nombre} | Viajeros: ${viajeros} | Noches: ${noches} | Estimado aproximado: $${estimado} USD.`;
}

formViaje.addEventListener("submit", function (evento) {
  evento.preventDefault();
  actualizarResumen();
});

botonesElegir.forEach(function (boton) {
  boton.addEventListener("click", function () {
    destinoSelect.value = boton.getAttribute("data-ruta");
    actualizarResumen();
    document.getElementById("planificador").scrollIntoView({ behavior: "smooth" });
  });
});

botonesFiltro.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const filtro = boton.getAttribute("data-filtro");

    botonesFiltro.forEach(function (b) {
      b.classList.remove("activo");
    });
    boton.classList.add("activo");

    tarjetas.forEach(function (tarjeta) {
      const tipo = tarjeta.getAttribute("data-tipo");
      if (filtro === "todos" || tipo === filtro) {
        tarjeta.style.display = "flex";
      } else {
        tarjeta.style.display = "none";
      }
    });
  });
});