# playwrightAutFramework
# Playwright Automation Framework repository for portfolio Demo, created just for evidence of Automation Experience.
#
## Descripción

Proyecto de automatización de pruebas para una empresa de Staff Augmentation usando Playwright y TypeScript con Page Object Model. Este proyecto permite ejecutar pruebas automatizadas de UI para validar el flujo de login y otras funcionalidades de la aplicación.

## Tecnologías Utilizadas

- **Playwright**: Framework de automatización para pruebas end-to-end.
- **TypeScript**: Lenguaje de programación tipado.
- **Page Object Model**: Patrón de diseño para organizar el código de las pruebas.
- **Node.js**: Entorno de ejecución.

## Estructura del Proyecto

```
parallel-careers-qa/
├── src/
│   ├── fixtures/
│   │   └── test-fixtures.ts          # Configuraciones de fixtures para pruebas
│   ├── pages/
│   │   ├── basePage.ts               # Página base con métodos comunes
│   │   ├── dashboardPage.ts          # Página del dashboard
│   │   └── logInPage.ts              # Página de login
│   ├── tests/
│   │   └── parallel-careers.spec.ts  # Archivo de pruebas principales
│   └── utils/                        # Utilidades auxiliares
├── playwright.config.ts               # Configuración de Playwright
├── package.json                       # Dependencias y scripts
├── exportToPdf.ts                     # Script para exportar reportes a PDF
├── inspect-login-flow.js              # Script de inspección del flujo de login
├── inspect-login.js                   # Script de inspección de login
├── FAQ.md                             # Preguntas frecuentes
├── playwright-report/                 # Reportes generados por Playwright
│   ├── index.html                     # Reporte HTML
│   └── data/                          # Datos del reporte
└── test-results/                      # Resultados de pruebas
    ├── results.json                   # Resultados en JSON
    └── ...                            # Capturas y contextos de error
```

## Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd <folder>
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```
   Esto también instalará automáticamente los navegadores necesarios para Playwright.

3. Si necesitas reinstalar los navegadores manualmente:
   ```bash
   npx playwright install
   ```

3. Configura las variables de entorno:
   - Crea un archivo `.env.local` o `.env` en la raíz del proyecto.
   - Agrega las credenciales necesarias (ejemplo):
     ```
     TEST_EMAIL=tu-email@ejemplo.com
     TEST_PASSWORD=tu-contraseña
     ```

## Ejecución de Pruebas

### Ejecutar todas las pruebas

```bash
npm run test
```

### Ejecutar pruebas en un navegador específico

```bash
npm run test:chromium  # Para Chromium
npm run test:firefox   # Para Firefox
```

### Ejecutar pruebas en modo UI (Interfaz Gráfica)

Para ejecutar las pruebas usando la interfaz gráfica de Playwright, que permite una experiencia interactiva para depurar y ejecutar pruebas:

```bash
npm run test:ui
```

Esto abrirá una interfaz en el navegador donde puedes:
- Seleccionar y ejecutar pruebas individuales.
- Ver los resultados en tiempo real.
- Depurar pruebas paso a paso.
- Visualizar capturas de pantalla y videos de fallos.

## 🛠️ Recomendación CLI robusta

- Usa `npm run test` en CI y entornos sin GUI.
- Usa `npm run test:ui` solo localmente con un terminal interactivo y navegador.
- Puedes forzar host/puerto con:
  ```bash
  npx playwright test --ui --ui-host=127.0.0.1 --ui-port=9323
  ```
- En `package.json`, el script `test:ui` se configuró a `playwright test --ui --ui-host=127.0.0.1 --ui-port=9323` y se añadió `test:ui:server` para acceso externo.

### Ejecutar pruebas en modo debug

```bash
npm run test:debug
```

## Reportes

Después de ejecutar las pruebas, puedes ver el reporte HTML generado:

```bash
npm run report
```

Esto abrirá el reporte en tu navegador predeterminado.

### Exportar reporte a PDF

Para exportar el reporte a un archivo PDF:

```bash
npm run export-pdf
```

## Scripts de Inspección

- `inspect-login.js`: Script para inspeccionar el flujo de login.
- `inspect-login-flow.js`: Script adicional para inspección del flujo de login.

Ejecuta estos scripts con Node.js si necesitas inspeccionar manualmente:

```bash
node inspect-login.js
node inspect-login-flow.js
```

## Contribución

1. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
2. Realiza tus cambios y agrega pruebas.
3. Ejecuta las pruebas: `npm run test`
4. Haz commit de tus cambios: `git commit -am 'Agrega nueva funcionalidad'`
5. Push a la rama: `git push origin feature/nueva-funcionalidad`
6. Crea un Pull Request.

## Licencia

Este proyecto está bajo la licencia ISC.

## Autor

Wilson Humerez QA Engineer