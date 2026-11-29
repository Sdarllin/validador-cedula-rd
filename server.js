const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/**
 * Valida una cédula dominicana mediante algoritmo Módulo 10 (Luhn).
 * Acepta formatos con o sin guiones (ej. 001-0000000-0 o 00100000000).
 */
function validarCedulaModulo10(entrada) {
  if (typeof entrada !== "string") {
    return { valida: false, mensaje: "La cédula debe ser una cadena de texto." };
  }

  const limpia = entrada.replace(/[-\s]/g, "");

  if (!/^\d{11}$/.test(limpia)) {
    return {
      valida: false,
      mensaje: "Cédula inválida: debe contener exactamente 11 dígitos numéricos."
    };
  }

  const digitos = limpia.split("").map(Number);
  const digitoVerificadorIngresado = digitos[10];
  let suma = 0;

  // Evaluamos los primeros 10 dígitos de izquierda a derecha (posiciones 0..9)
  // Posiciones pares (0, 2, 4, 6, 8) -> factor 1; impares (1, 3, 5, 7, 9) -> factor 2
  for (let i = 0; i < 10; i++) {
    const factor = i % 2 === 0 ? 1 : 2;
    let producto = digitos[i] * factor;

    if (producto > 9) {
      producto -= 9; // Igual a sumar ambos dígitos del producto
    }

    suma += producto;
  }

  const digitoVerificadorCalculado = (10 - (suma % 10)) % 10;
  const esValida = digitoVerificadorCalculado === digitoVerificadorIngresado;

  return {
    cedula: limpia,
    valida: esValida,
    digitoVerificadorCalculado,
    digitoVerificadorIngresado,
    mensaje: esValida
      ? "La cédula es VÁLIDA según el algoritmo del módulo 10."
      : "La cédula es INVÁLIDA según el algoritmo del módulo 10."
  };
}

app.post("/api/validar-cedula", (req, res) => {
  const { cedula } = req.body || {};
  const resultado = validarCedulaModulo10(cedula);
  res.status(resultado.valida ? 200 : 400).json(resultado);
});

app.listen(PORT, () => {
  console.log(`Servicio ejecutándose en http://localhost:${PORT}`);
});
