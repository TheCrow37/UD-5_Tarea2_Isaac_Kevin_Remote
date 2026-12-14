// Muestra un saludo en la página
function mostrarSaludo() {
  const mensaje = document.getElementById("mensaje");

  if (!mensaje) {
    alert("¡Hola! Bienvenidos a nuestra página.");
    return;
  }

  mensaje.textContent = "¡Hola! Gracias por visitar nuestra página.";
}

// Cambia entre el tema claro y el oscuro
function cambiarTema() {
  document.body.classList.toggle("tema-oscuro");

  const boton = document.getElementById("boton-tema");

  if (boton) {
    const temaOscuroActivo = document.body.classList.contains("tema-oscuro");
    boton.textContent = temaOscuroActivo ? "Activar tema claro" : "Activar tema oscuro";
  }
}

// Muestra u oculta información adicional
function mostrarInformacion() {
  const informacion = document.getElementById("informacion-extra");

  if (!informacion) {
    alert("Añade un elemento con id=\"informacion-extra\" en el HTML.");
    return;
  }

  informacion.hidden = !informacion.hidden;
}

// Actualiza un contador de visitas a la página
function contarVisita() {
  const contador = document.getElementById("contador");

  if (!contador) return;

  const visitas = Number(localStorage.getItem("visitas") || 0) + 1;
  localStorage.setItem("visitas", visitas);
  contador.textContent = `Visitas en este navegador: ${visitas}`;
}

// Cuenta la visita cuando se carga la página
document.addEventListener("DOMContentLoaded", contarVisita);
