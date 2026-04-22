import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * Carga las variables de entorno desde el archivo .env.local o .env
 * 
 * Primero intenta cargar desde .env.local (para configuración local/personal)
 * Si no existe o no tiene TEST_EMAIL, intenta desde .env
 */
dotenv.config({ path: path.resolve(__dirname, '.env.local') });

// Si no se cargaron las variables de .env.local, intenta desde .env
if (!process.env.TEST_EMAIL) {
  dotenv.config({ path: path.resolve(__dirname, '.env') });
}

/**
 * Obtiene variables de entorno con valores por defecto
 */
const getEnvVariable = (name: string, defaultValue: string): string => {
  return process.env[name] || defaultValue;
};

/**
 * Exporta la configuración de Playwright
 * 
 * Esta configuración carga valores desde variables de entorno (.env)
 * Lo que facilita cambiar configuración sin modificar código
 * 
 * Para más información:
 * https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  /**
   * Directorio donde están las pruebas
   */
  testDir: './src/tests',

  /**
   * Ejecutar todas las pruebas en paralelo, incluso dentro del mismo archivo
   */
  fullyParallel: true,

  /**
   * Fallar en CI si se detecta test.only
   */
  forbidOnly: !!process.env.CI,

  /**
   * Número de reintentos
   * En CI: 2 reintentos
   * Localmente: 0 (sin reintentos)
   */
  retries: process.env.CI ? 2 : 0,

  /**
   * Número de workers (procesos paralelos)
   * En CI: 1 worker (más estable)
   * Localmente: lee de .env (PLAYWRIGHT_WORKERS) o usa 4 por defecto
   */
  workers: process.env.CI ? 1 : parseInt(getEnvVariable('PLAYWRIGHT_WORKERS', '4')),

  /**
   * Timeout global para todas las pruebas (en ms)
   * Lee de .env (PLAYWRIGHT_TIMEOUT) o usa 15000 (15s) por defecto
   */
  timeout: parseInt(getEnvVariable('PLAYWRIGHT_TIMEOUT', '15000')),

  /**
   * Reportes a generar después de las pruebas
   */
  reporter: [
    // Reporte HTML interactivo
    ['html', { open: getEnvVariable('PLAYWRIGHT_OPEN_REPORT', 'on-failure') as 'always' | 'never' | 'on-failure' }],
    // Reporte en consola
    ['list'],
    // Reporte JSON para procesamiento automatizado
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  /**
   * Configuración compartida para todos los proyectos (navegadores)
   */
  use: {
    /**
     * URL base de la aplicación
     * Se lee de .env (PLAYWRIGHT_BASE_URL)
     * Por defecto: http://localhost:3000
     */
    baseURL: getEnvVariable('PLAYWRIGHT_BASE_URL', 'https://qacareers.parallelstaff.com/'),

    /**
     * Ignorar errores HTTPS
     * Útil para certificados autofirmados en desarrollo
     */
    ignoreHTTPSErrors: true,

    /**
     * Timeout para esperar acciones (click, fill, etc.)
     */
    actionTimeout: parseInt(getEnvVariable('PLAYWRIGHT_ACTION_TIMEOUT', '10000')),

    /**
     * Trazas para debugging (se guardan solo si falla la prueba)
     */
    trace: 'on-first-retry',
  },

  /**
   * Configuración de proyectos (navegadores a usar)
   */
  projects: [
    /**
     * Proyecto Chromium
     * Navegador basado en Chromium (usado por Chrome, Edge)
     */
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],

        /**
         * Captura de pantalla al fallar
         * Se lee de .env (PLAYWRIGHT_SCREENSHOT)
         * Valores: 'only-on-failure' | 'off'
         */
        screenshot: getEnvVariable('PLAYWRIGHT_SCREENSHOT', 'only-on-failure') as 'only-on-failure' | 'off' | 'on' | undefined,

        /**
         * Captura de video al fallar
         * Se lee de .env (PLAYWRIGHT_VIDEO)
         * Valores: 'retain-on-failure' | 'off'
         */
        video: getEnvVariable('PLAYWRIGHT_VIDEO', 'retain-on-failure') as 'retain-on-failure' | 'off' | 'on' | undefined,
      },
    },

    /**
     * Proyecto Firefox
     */
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        screenshot: getEnvVariable('PLAYWRIGHT_SCREENSHOT', 'only-on-failure') as 'only-on-failure' | 'off' | 'on' | undefined,
        video: getEnvVariable('PLAYWRIGHT_VIDEO', 'retain-on-failure') as 'retain-on-failure' | 'off' | 'on' | undefined,
      },
    },

    /**
     * Proyectos opcionales para pruebas en dispositivos móviles
     * Descomentar para habilitar
     */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },
  ],

  /**
   * Servidor web a iniciar antes de las pruebas
   * 
   * Útil si tu aplicación está en Node/npm
   * Descomentar y configurar según necesites
   */
  // webServer: {
  //   /**
  //    * Comando para iniciar tu aplicación
  //    */
  //   command: 'npm run dev',
  //   /**
  //    * URL donde estará disponible la aplicación
  //    */
  //   url: 'http://localhost:3000',
  //   /**
  //    * Reutilizar servidor existente en desarrollo
  //    */
  //   reuseExistingServer: !process.env.CI,
  //   /**
  //    * Timeout para que el servidor esté listo
  //    */
  //   timeout: 120 * 1000,
  // },

  /**
   * Configuración de expect (aserciones)
   */
  expect: {
    /**
     * Timeout para aserciones
     * Útil cuando se espera a que un elemento aparezca
     */
    timeout: parseInt(getEnvVariable('EXPECT_TIMEOUT', '5000')),
  },
});
