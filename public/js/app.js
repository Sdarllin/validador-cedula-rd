import { formatearCedula, validarCedulaModulo10 } from "./validator.js";

const form = document.getElementById("cedula-form");
const input = document.getElementById("cedula-input");
const resultadoBox = document.getElementById("resultado-box");
const resultadoMensaje = document.getElementById("resultado-mensaje");
const resultadoDetalle = document.getElementById("resultado-detalle");

input.addEventListener("input", () => {
  input.value = formatearCedula(input.value);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const resultado = validarCedulaModulo10(input.value);

  resultadoBox.hidden = false;
  resultadoBox.classList.remove("alert--valid", "alert--invalid");
  resultadoBox.classList.add(resultado.valida ? "alert--valid" : "alert--invalid");

  resultadoMensaje.textContent = `${resultado.mensaje} (${resultado.cedulaFormateada})`;
  resultadoDetalle.textContent = resultado.detalle;
});
