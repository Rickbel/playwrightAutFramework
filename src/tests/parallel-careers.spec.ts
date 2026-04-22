/**
 * Suite de Pruebas para Parallel Careers
 * ir agregando mas pages segun se avance con el Framework de pruebas
 * 
 */

import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/logInPage';
import { DashboardPage } from '../pages/dashboardPage';




/**
 * Suite de Pruebas para Parallel Careers
 * 
 * Este archivo contiene las pruebas automatizadas para validar
 * las funcionalidades principales de la aplicación Parallel Careers.
 * 
 * Las pruebas cubren:
 * 1. Login exitoso
 * 2. TBW - Agregar más pruebas a medida que se desarrollen nuevas funcionalidades
 * 
 * Cada prueba sigue el patrón AAA (Arrange-Act-Assert):
 * - Arrange: Preparar los datos y el estado inicial
 * - Act: Realizar las acciones a probar
 * - Assert: Verificar que los resultados sean los esperados
 */


/**
 * Hook que se ejecuta ANTES de cada prueba (beforeEach)
 * En este caso, configuramos el navegador para tener un tamaño de pantalla consistente
 */
test.beforeEach(async ({ page }) => {
  // Establece el tamaño de la ventana del navegador a 1280x720
  // Esto asegura consistencia en las pruebas entre diferentes máquinas
  await page.setViewportSize({ width: 1280, height: 720 });
});


/**
 * PRUEBA 1: Login Exitoso
 * 
 * Objetivo: Validar que un usuario con credenciales válidas
 * puede iniciar sesión exitosamente y es redirigido al dashboard
 */
test('Login exitoso con credenciales válidas', async ({ page }) => {
  // ==================== ARRANGE ====================
  // Preparar los datos de login desde variables de entorno (.env)
  // Si las variables no están definidas, usa valores por defecto
  const email = process.env.TEST_EMAIL || 'usuario@example.com';
  const password = process.env.TEST_PASSWORD || 'ContraseñaValida123!';
  
  // Crear una instancia de LoginPage con la página actual
  const loginPage = new LoginPage(page);

  // ==================== ACT ====================
  // Navegar a la página de login (asumimos que baseURL está configurada)
  await loginPage.navigateTo('/sign-in');
  
  // Verificar que la página de login está visible
  // Esto es importante para asegurar que la página se cargó correctamente
  const isLoginPageVisible = await loginPage.isLoginPageVisible();
  expect(isLoginPageVisible).toBe(true);
  
  // Realizar el login con las credenciales válidas
  // Este método ingresa el email, contraseña y hace clic en el botón de login
  await loginPage.performLogin(email, password);

  // ==================== ASSERT ====================
  // Crear una instancia de DashboardPage para verificar el estado post-login
  const dashboardPage = new DashboardPage(page);
  
  // Verificar que el dashboard es visible después del login
  // Esto confirma que el login fue exitoso y el usuario fue redirigido correctamente
  const isDashboardVisible = await dashboardPage.isDashboardVisible();
  expect(isDashboardVisible).toBe(true);
  
  // Verificar que la URL actual contiene '/dashboard'
  // Esto es una validación adicional de que estamos en la página correcta
  const isOnDashboard = await dashboardPage.isOnDashboardUrl();
  expect(isOnDashboard).toBe(true);
  
  // Obtener y verificar el mensaje de bienvenida
  // El mensaje debe contener el nombre del usuario o un texto de bienvenida
  const welcomeMessage = await dashboardPage.isOnCareersHP();
  expect(welcomeMessage).toBeTruthy();
});