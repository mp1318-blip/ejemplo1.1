// 1. Generar guirnalda de luces navideñas
const guirnalda = document.getElementById("guirnalda");
const totalFocos = window.innerWidth < 600 ? 12 : 22;
for (let i = 0; i < totalFocos; i++) {
  const foco = document.createElement("span");
  foco.className = "foco";
  guirnalda.appendChild(foco);
}

// 2. Planificador y cálculo de viaje
const formViaje = document.getElementById("formViaje");
const destinoSelect = document.getElementById("destinoSelect");
const viajerosInput = document.getElementById("viajeros");
const nochesInput = document.getElementById("noches");
const textoResumen = document.getElementById("textoResumen");
const resumenBox = document.getElementById("resumenBox");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const tarjetas = document.querySelectorAll(".tarjeta");
const botonesElegir = document.querySelectorAll(".btn-elegir");

function actualizarResumen() {
  const [nombre, precioBase] = destinoSelect.value.split("|");
  const viajeros = Math.max(1, parseInt(viajerosInput.value, 10) || 1);
  const noches = Math.max(1, parseInt(nochesInput.value, 10) || 1);
  const estimado = Math.round(Number(precioBase) * viajeros * (noches / 3));

  textoResumen.innerHTML =
    `Destino elegido: <strong>${nombre}</strong> | Viajeros: <strong>${viajeros}</strong> | ` +
    `Noches: <strong>${noches}</strong> | Estimado aproximado: <strong>$${estimado} USD</strong>.`;

  resumenBox.classList.add("destacar");
  setTimeout(() => resumenBox.classList.remove("destacar"), 300);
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

// 3. Filtro de destinos
botonesFiltro.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const filtro = boton.getAttribute("data-filtro");

    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");

    tarjetas.forEach(function (tarjeta) {
      const tipo = tarjeta.getAttribute("data-tipo");
      tarjeta.style.display = filtro === "todos" || tipo === filtro ? "flex" : "none";
    });
  });
});

// 4. Nieve suave en el fondo
const canvas = document.getElementById("nieve");
const ctx = canvas.getContext("2d");
let ancho, alto, copos;

function iniciarNieve() {
  ancho = canvas.width = window.innerWidth;
  alto = canvas.height = window.innerHeight;
  copos = Array.from({ length: 65 }, () => ({
    x: Math.random() * ancho,
    y: Math.random() * alto,
    r: Math.random() * 2.8 + 1,
    d: Math.random() * 0.9 + 0.4
  }));
}

let angulo = 0;
function animarNieve() {
  ctx.clearRect(0, 0, ancho, alto);
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.beginPath();
  for (const c of copos) {
    ctx.moveTo(c.x, c.y);
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, true);
  }
  ctx.fill();

  angulo += 0.01;
  for (const c of copos) {
    c.y += Math.pow(c.d, 2) + 0.5;
    c.x += Math.sin(angulo) * 0.6;
    if (c.y > alto) {
      c.y = -5;
      c.x = Math.random() * ancho;
    }
  }
  requestAnimationFrame(animarNieve);
}

window.addEventListener("resize", iniciarNieve);
iniciarNieve();
animarNieve();