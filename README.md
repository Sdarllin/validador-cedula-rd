# Validador de Cédula Dominicana (Módulo 10)

Servicio web desarrollado en Node.js y Express para validar números de cédula de identidad y electoral de República Dominicana mediante el algoritmo del **Módulo 10 (Luhn)**.

## Requisitos
- [Node.js](https://nodejs.org/) (v16 o superior)

## Instalación y ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Iniciar el servidor:
   ```bash
   npm start
   ```

3. Abrir en el navegador:
   `http://localhost:3000`

## Endpoint de API

- **URL:** `POST /api/validar-cedula`
- **Cuerpo JSON:**
  ```json
  {
    "cedula": "001-0000000-0"
  }
  ```
- **Respuesta:**
  ```json
  {
    "cedula": "00100000000",
    "valida": false,
    "digitoVerificadorCalculado": 9,
    "digitoVerificadorIngresado": 0,
    "mensaje": "La cédula es INVÁLIDA según el algoritmo del módulo 10."
  }
  ```
