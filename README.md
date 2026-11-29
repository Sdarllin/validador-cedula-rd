# Validador de Cédula Dominicana (Módulo 10)

Aplicación web desarrollada con **HTML5**, **CSS3** y **JavaScript modular (ES Modules)** para validar números de cédula de identidad y electoral de República Dominicana mediante el algoritmo del **Módulo 10 (Luhn)**.

## Estructura del proyecto

```text
validador-cedula-rd/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── app.js
│   │   └── validator.js
│   └── index.html
├── .gitignore
└── README.md
```

## Funcionamiento del Módulo 10

1. Se eliminan guiones y espacios y se verifica que la entrada tenga **11 dígitos**.
2. Los primeros 10 dígitos se multiplican alternadamente por `1` y `2`.
3. Si algún resultado es mayor que `9`, se le resta `9` (suma de sus dígitos).
4. Se suman los 10 resultados y se calcula `(10 - (suma % 10)) % 10`.
5. Si el valor obtenido coincide con el 11.º dígito, la cédula es válida.

## Despliegue en GitHub Pages

1. Subir el proyecto a la rama `main` de GitHub.
2. En el repositorio, ir a **Settings > Pages > Build and deployment > Source** y elegir **GitHub Actions**.
3. El flujo `.github/workflows/deploy-pages.yml` publicará automáticamente la carpeta `public/`.
