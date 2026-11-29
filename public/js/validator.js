/**
 * Limpia guiones y espacios de una entrada de cédula.
 * @param {string} valor
 * @returns {string}
 */
export function limpiarCedula(valor) {
  return String(valor ?? "").replace(/[-\s]/g, "");
}

/**
 * Formatea una cadena numérica al patrón visual XXX-XXXXXXX-X mientras se escribe.
 * @param {string} valor
 * @returns {string}
 */
export function formatearCedula(valor) {
  const soloDigitos = String(valor ?? "").replace(/\D/g, "").slice(0, 11);

  if (soloDigitos.length <= 3) return soloDigitos;
  if (soloDigitos.length <= 10) {
    return `${soloDigitos.slice(0, 3)}-${soloDigitos.slice(3)}`;
  }
  return `${soloDigitos.slice(0, 3)}-${soloDigitos.slice(3, 10)}-${soloDigitos.slice(10)}`;
}

/**
 * Valida una cédula de identidad y electoral dominicana mediante el algoritmo Módulo 10.
 * @param {string} entrada
 * @returns {{
 *   valida: boolean,
 *   cedulaFormateada: string,
 *   mensaje: string,
 *   detalle: string
 * }}
 */
export function validarCedulaModulo10(entrada) {
  const limpia = limpiarCedula(entrada);

  if (!/^\d{11}$/.test(limpia)) {
    return {
      valida: false,
      cedulaFormateada: entrada,
      mensaje: "Cédula inválida",
      detalle: "Debe contener exactamente 11 dígitos numéricos."
    };
  }

  // Evita secuencias triviales de ceros completos
  if (/^0{11}$/.test(limpia)) {
    return {
      valida: false,
      cedulaFormateada: formatearCedula(limpia),
      mensaje: "Cédula inválida",
      detalle: "El número de cédula no puede estar compuesto únicamente por ceros."
    };
  }

  const digitos = limpia.split("").map(Number);
  const digitoVerificadorIngresado = digitos[10];
  let suma = 0;

  for (let i = 0; i < 10; i++) {
    const multiplicador = i % 2 === 0 ? 1 : 2;
    let producto = digitos[i] * multiplicador;

    if (producto > 9) {
      producto -= 9;
    }

    suma += producto;
  }

  const digitoVerificadorEsperado = (10 - (suma % 10)) % 10;
  const esValida = digitoVerificadorEsperado === digitoVerificadorIngresado;

  return {
    valida: esValida,
    cedulaFormateada: formatearCedula(limpia),
    mensaje: esValida ? "Cédula VÁLIDA" : "Cédula INVÁLIDA",
    detalle: esValida
      ? `El dígito verificador (${digitoVerificadorIngresado}) cumple con el algoritmo del Módulo 10.`
      : `Dígito verificador recibido: ${digitoVerificadorIngresado}. Dígito esperado: ${digitoVerificadorEsperado}.`
  };
}
