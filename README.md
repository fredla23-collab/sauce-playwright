# 🧪 (QA Reto) FrontEnd web Saucedemo

Este proyecto implementa pruebas automatizadas **end-to-end** para la aplicación [Sauce Demo](https://www.saucedemo.com/) usando **Playwright** y **Cucumber.js**.

Incluye escenarios de login, compra de productos y validación de errores.

---

## 🚀 Tecnologías utilizadas

- **Node.js** (>= 18)
- **Playwright**
- **Cucumber.js**
- **IntelliJ IDEA** (opcional, también funciona desde terminal)

---

## 📂 Estructura del proyecto

```plaintext
sauce-playwright/
│── tests/
│   ├── features/         # Archivos .feature (Gherkin)
│   │   ├── login.feature
│   │   └── checkout.feature
│   │
│   ├── steps/            # Step definitions (JS)
│   │   └── steps.js
│   │
│   └── pages/            # Page Objects
│       ├── loginPage.js
│       ├── productsPage.js
│       ├── cartPage.js
│       └── checkoutPage.js
│
├── package.json
└── README.md
```
# 🚀 Sauce Playwright + Cucumber

## 🔧 Instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/tuusuario/sauce-playwright.git
   cd sauce-playwright
   
2. **Instala dependencias:**
   ```bash
   npm install

3. **Instala los navegadores de Playwright:**
   ```bash
   npx playwright install

---

## ▶️ Ejecución de pruebas
### ✅ Modo headless (rápido, sin abrir navegador)
Edita el archivo `tests/steps/steps.js`, en el hook `Before`:
```jshelllanguage
js
    
browser = await chromium.launch({ headless: false, slowMo: 500 });
```
y luego ejecuta:
```
bash

npx cucumber-js
```

### 🔑 Credenciales de prueba
Se utilizan los usuarios provistos por **Sauce Demo**:
- **Usuario estándar**
`standard_user / secret_sauce`
- **Usuario bloqueado**
`locked_out_user / secret_sauce`

---
### ✅ Escenarios implementados
✔️ Login exitoso con usuario válido.

✔️ Login fallido con usuario bloqueado.

✔️ Compra de un producto (flujo completo hasta la confirmación).

### 🧑‍💻 Ejecutar en IntelliJ IDEA
1. Abrir el proyecto en IntelliJ.
2. Configurar el Node interpreter:

  `~File > Settings > Languages & Frameworks > Node.js.`
3. Agregar una configuración de ejecución:
- **Command**: npx cucumber-js
- **Working directory**: carpeta raíz del proyecto.
4. Ejecutar y ver resultados en la consola de IntelliJ.

### 📸 Resultados esperados
En **modo visual**, se abrirá una ventana del navegador mostrando las interacciones paso a paso.
En **modo headless**, verás solo el resultado en consola:

```bash
3 scenarios (3 passed)
14 steps (14 passed)
0m08.123s
```

## 👉 Este proyecto puede usarse como Reto QA Automation para practicar:
- 📦 Page Object Model (POM)
- 🥒 Integración Cucumber + Playwright
- ⚡ Ejecución en modo headless y visual