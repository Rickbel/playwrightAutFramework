# ❓ Preguntas Frecuentes (FAQ) y Tips

Respuestas a preguntas comunes sobre el proyecto de automatización de Parallel Plus.

---

## 🤔 Preguntas Frecuentes

### General

**P: ¿Qué es Playwright?**
R: Playwright es un framework de automatización de pruebas moderno creado por Microsoft. Permite automatizar navegadores web (Chromium, Firefox, WebKit) y está completamente soportado para TypeScript, JavaScript, Python, Java y .NET. Es una alternativa moderna a Selenium.

**P: ¿Por qué usar Page Object Model?**
R: El POM es un patrón de diseño que mejora la mantenibilidad y escalabilidad de las pruebas al:
- Separar la lógica de prueba de los detalles de implementación
- Facilitar cambios en la interfaz sin afectar las pruebas
- Reutilizar código entre pruebas
- Mejorar la legibilidad del código

**P: ¿Necesito conocimientos de programming avanzados?**
R: No. Este proyecto está diseñado para ser aprendible incluso para principiantes. El código está ampliamente comentado en español. Comienza con la lectura de los comments en `BasePage.ts`.

---

### Instalación y Setup

**P: Recibo el error "npm: command not found"**
R: Necesitas instalar Node.js. Descárgalo de https://nodejs.org/es/ e instálalo.

**P: ¿Por qué tarda tanto la primera instalación?**
R: La primera vez que ejecutas `npx playwright install`, Playwright debe descargar los navegadores (Chromium, Firefox, WebKit) que juntos tienen varios cientos de MB. Las siguientes ejecuciones serán más rápidas.

**P: Instalé dependencias pero recibo errores de módulos no encontrados**
R: Prueba eliminar `node_modules` y reinstalar:
```bash
rm -rf node_modules package-lock.json
npm install
npx playwright install --with-deps
```

**P: ¿Debo instalar Chrome, Firefox y Safari?**
R: No. Playwright descarga sus propias versiones de los navegadores. No interfieren con tus navegadores instalados.

---

### Ejecución de Pruebas

**P: ¿Cuál es la diferencia entre `npm test` y `npm run test:ui`?**
R:
- `npm test`: Ejecuta pruebas en modo headless (sin interfaz visual). Más rápido, ideal para CI/CD.
- `npm run test:ui`: Abre una interfaz visual donde puedes ver cada paso, pausar, y depurar. Ideal para desarrollo.

**P: ¿Cómo ejecuto una sola prueba en lugar de todas?**
R: 
```bash
# Ejecutar un archivo específico
npx playwright test src/tests/parallel-plus.spec.ts

# Ejecutar una prueba específica por nombre
npx playwright test -g "Login Exitoso"

# Ejecutar en un navegador específico
npx playwright test --project=chromium

# Ejecutar en modo debug
npx playwright test --debug
```

**P: Las pruebas corren muy lentamente**
R: Esto puede ser por varias razones:
1. Tu aplicación es lenta: Verifica que localhost:3000 esté respondiendo rápido
2. Hay pocos workers: Aumenta `workers` en `playwright.config.ts`
3. Hay muchas esperas: Revisa que los selectores CSS sean correctos
4. La máquina no tiene suficientes recursos: Cierra otras aplicaciones

**P: ¿Puedo ejecutar pruebas en CI/CD?**
R: Sí. El proyecto incluye un workflow de GitHub Actions en `.github/workflows/playwright.yml`. Las pruebas se ejecutarán automáticamente en cada push y pull request.

---

### Page Objects y Selectores

**P: Mi selector CSS no funciona. ¿Cómo lo arreglo?**
R: 
1. Abre DevTools: Presiona `F12`
2. Haz clic en el elemento e inspecciona su selector
3. Prueba el selector en la consola: `document.querySelector('.mi-selector')`
4. Actualiza el selector en tu Page Object
5. Ejecuta nuevamente la prueba

**P: ¿Qué pasa si la interfaz de usuario cambia?**
R: La mayoría de cambios requieren actualizar solo los selectores CSS en los Page Objects. Las pruebas mismas generalmente no necesitan cambios. Esto es una ventaja del POM.

**P: ¿Debo crear un Page Object para cada página?**
R: No necesariamente. Si una página es muy simple (solo verificar que aparece), no es obligatorio. Pero es recomendado para consistencia y facilidad de mantenimiento.

**P: ¿Cómo selecciono un elemento dinámico que se genera?**
R: Usa selectores más específicos:
```typescript
// En lugar de
private readonly button = 'button';

// Usa
private readonly loginButton = 'button[type="submit"][data-testid="login-btn"]';

// O usa XPath si es necesario
private readonly userMenu = '//*[@aria-label="Menu del usuario"]';

// O busca por texto
private readonly logoutLink = 'text="Cerrar Sesión"';
```

---

### Debugging y Troubleshooting

**P: Mi prueba falla pero no sé por qué**
R: Sigue estos pasos:
1. Ejecuta en modo UI: `npm run test:ui`
2. Pausa la ejecución cuando falles
3. Inspecciona elementos con DevTools
4. Revisa screenshots/videos en el reporte
5. Usa `Logger.info()` para agregar logs

**P: ¿Cómo veo qué está haciendo Playwright en tiempo real?**
R: Usa `npm run test:ui`. Verás cada acción en tiempo real.

**P: ¿Puedo pausar la ejecución de una prueba?**
R: Sí. Agregua `await page.pause()` en tu código:
```typescript
await loginPage.performLogin(email, password);
await page.pause();  // Se detiene aquí y abre DevTools
await dashboardPage.navigateToProjects();
```

**P: ¿Cómo obtengo logs más detallados?**
R: Usa el Logger helper:
```typescript
import { Logger } from '../utils/helpers';

Logger.info('Mensaje de información');
Logger.error('Mensaje de error');
Logger.success('Operación exitosa');
Logger.debug('Mensaje de debug (solo si DEBUG=true)');
```

---

### Aserciones y Validaciones

**P: ¿Cuál es la diferencia entre `toEqual()` y `toBe()`?**
R:
- `toBe()`: Compara referencias exactas (===). Úsalo para primitivos.
- `toEqual()`: Compara valores profundamente. Úsalo para objetos y arrays.

```typescript
expect(5).toBe(5);                    // ✓ Bien
expect({a: 1}).toEqual({a: 1});       // ✓ Bien
expect({a: 1}).toBe({a: 1});          // ✗ Falla
```

**P: ¿Cómo verifico texto parcial en lugar de exacto?**
R: Usa `toContain()`:
```typescript
const message = 'Bienvenido Usuario';
expect(message).toContain('Bienvenido');  // ✓ Pasa
expect(message).toBe('Bienvenido Usuario');  // ✓ También pasa
```

**P: ¿Puedo hacer múltiples aserciones en una prueba?**
R: Sí, es normal hacer múltiples aserciones:
```typescript
test('Multiple assertions', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigateTo('/login');
  expect(await loginPage.isLoginPageVisible()).toBe(true);
  
  await loginPage.performLogin(email, password);
  expect(await dashboardPage.isDashboardVisible()).toBe(true);
  expect(page.url()).toContain('/dashboard');
});
```

---

### Reportes y Resultados

**P: ¿Dónde están los reportes?**
R: 
- **Reporte HTML**: `playwright-report/index.html`
- **Resultados JSON**: `test-results/results.json`
- **Artifacts en CI**: En GitHub Actions, en la pestaña "Artifacts" de cada ejecución

**P: ¿Cómo veo el reporte después de ejecutar pruebas?**
R: 
```bash
npm run report
```

**P: ¿Por qué no hay screenshots si las pruebas fallaron?**
R: Verifica que en `playwright.config.ts` tengas:
```typescript
screenshot: 'only-on-failure',  // Esto debe estar configurado
video: 'retain-on-failure',
```

**P: ¿Cómo descargo los reportes de GitHub Actions?**
R: 
1. Ve a la ejecución del workflow en GitHub
2. Baja en "Artifacts"
3. Descarga `playwright-report`
4. Extrae el ZIP y abre `index.html` en tu navegador

---

### Configuración y Extensiones

**P: ¿Cómo cambio la URL base de la aplicación?**
R: Edita `playwright.config.ts`:
```typescript
use: {
  baseURL: 'https://mi-app.com',  // Cambiar esto
}
```

**P: ¿Cómo agrego más navegadores (móvil)?**
R: En `playwright.config.ts`, descomenta:
```typescript
{
  name: 'Mobile Chrome',
  use: { ...devices['Pixel 5'] },
},
```

**P: ¿Puedo ejecutar pruebas en paralelo?**
R: Sí, por defecto se ejecutan en paralelo. Ajusta en `playwright.config.ts`:
```typescript
workers: 8,  // Aumentar para más paralelismo
```

**P: ¿Cómo integro esto con Git/GitHub?**
R: El proyecto ya incluye configuración de GitHub Actions. Solo necesitas:
1. Hacer push a GitHub
2. GitHub Actions ejecutará automáticamente las pruebas
3. Ver resultados en la pestaña "Actions"

---

## 💡 Tips y Trucos

### Tips de Rendimiento

1. **Usa `waitForNavigation()` solo cuando sea necesario**
   ```typescript
   // ✓ Bien - Espera solo cuando hay navegación
   await loginPage.clickLoginButton();
   await loginPage.waitForNavigation();
   
   // ✗ Evitar - Espera innecesaria
   await page.waitForTimeout(5000);
   ```

2. **Paraleliza pruebas independientes**
   - Incrementa `workers` en `playwright.config.ts`
   - Asegúrate que cada prueba es independiente

3. **Reutiliza sesiones entre pruebas** (si es posible)
   ```typescript
   // En playwright.config.ts, guardar y reutilizar auth
   use: {
    storageState: '.auth/user.json',
   }
   ```

### Tips de Desarrollo

1. **Crea constantes para selectores comunes**
   ```typescript
   // En src/utils/constants.ts
   export const SELECTORS = {
     emailInput: 'input[name="email"]',
     // ... más selectores
   };
   ```

2. **Usa fixtures para datos de prueba**
   ```typescript
   // Reutilizar usuarios, productos, etc.
   test('my test', async ({ loginPage, user }) => {
   ```

3. **Agrupa pruebas relacionadas**
   ```typescript
   test.describe('Login flow', () => {
     test('successful login', async () => {});
     test('invalid password', async () => {});
     test('user not found', async () => {});
   });
   ```

### Tips de Debugging

1. **Usa `page.pause()` para pausar ejecución**
   ```typescript
   await page.pause();  // Se abre DevTools aquí
   ```

2. **Toma screenshots en puntos específicos**
   ```typescript
   await page.screenshot({ path: 'debug.png' });
   ```

3. **Usa `page.evaluate()` para ejecutar código en el navegador**
   ```typescript
   const text = await page.evaluate(() => {
     return document.querySelector('.header').textContent;
   });
   ```

4. **Inspecciona requests de red**
   ```typescript
   page.on('response', response => {
     console.log('Response:', response.url(), response.status());
   });
   ```

---

## 📚 Recursos Adicionales

- [Documentación Oficial de Playwright](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Jest Expect Matchers](https://jestjs.io/docs/expect)
- [CSS Selectors](https://www.w3schools.com/cssref/selectors.php)
- [XPath Tutorial](https://www.w3schools.com/xml/xpath_intro.asp)

---

¿Tienes más preguntas? ¡Crea un issue en GitHub! 🚀
