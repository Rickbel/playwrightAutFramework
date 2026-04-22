// Archivo de Fixtures - Datos de Prueba
//
// Este archivo contiene fixtures (datos predefinidos) que se pueden usar
// en múltiples pruebas. Los fixtures garantizan consistencia y facilitan
// el mantenimiento de datos de prueba.

import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/logInPage';
import { DashboardPage } from '../pages/dashboardPage';

/**
 * Interfaz para datos de usuario
 */
interface User {
  email: string;
  password: string;
  name: string;
  role?: string;
}


/**
 * Define los usuarios disponibles para las pruebas
 */
const USERS = {
  /**
   * Usuario válido para pruebas de login y operaciones normales
   */
  validUser: {
    email: 'qaatps@yopmail.com',
    password: 'RandomQA123*',
    name: 'Automation User',
    role: 'Automation User'
  } as User,

  /**
   * Usuario administrador para pruebas de funcionalidades admin
   */
  adminUser: {
    email: 'admin@parallel-plus.test',
    password: 'AdminPassword123!',
    name: 'Administrador',
    role: 'admin'
  } as User,

  /**
   * Usuario con permiso limitado
   */
  limitedUser: {
    email: 'usuario.limitado@parallel-plus.test',
    password: 'LimitedPassword123!',
    name: 'Usuario Limitado',
    role: 'limited'
  } as User
};

/**
 * Fixture para Page Objects
 * 
 * Proporciona instancias de Page Objects ya inicializadas
 * a cada prueba que los solicite
 */
type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

/**
 * Fixture para usuarios
 * 
 * Proporciona acceso fácil a usuarios predefinidos
 */
type UserFixtures = {
  user: User;
  adminUser: User;
};


/**
 * Fixture para realizar login automático
 * 
 * Realiza el flujo completo de login antes de cada prueba
 * que lo solicite
 */
type AuthFixtures = {
  authenticatedPage: void;
};

/**
 * Combina todos los fixtures
 */
type TestFixtures = PageFixtures & UserFixtures & AuthFixtures;

/**
 * Exporta el test extendido con todos los fixtures
 * 
 * USO EN PRUEBAS:
 * 
 * test('My test', async ({ loginPage, user, authenticatedPage }) => {
 *   // Ahora tienes acceso a loginPage, user, y ya estás autenticado
 * });
 */
export const test = base.extend<TestFixtures>({
  /**
   * Fixture: loginPage
   * 
   * Proporciona una instancia de LoginPage inicializada
   */
  loginPage: async ({ page }, use) => {
    // Crear instancia de LoginPage
    const loginPage = new LoginPage(page);
    
    // Proporcionar al test
    await use(loginPage);
    
    // Cleanup (si es necesario)
    // Por ejemplo, borrar cookies de sesión
  },

  /**
   * Fixture: dashboardPage
   * 
   * Proporciona una instancia de DashboardPage inicializada
   */
  dashboardPage: async ({ page }, use) => {
    // Crear instancia de DashboardPage
    const dashboardPage = new DashboardPage(page);
    
    // Proporcionar al test
    await use(dashboardPage);
  },

  /**
   * Fixture: user
   * 
   * Proporciona un usuario válido para pruebas
   */
  user: async ({}, use) => {
    // Proporcionar el usuario válido
    await use(USERS.validUser);
  },

  /**
   * Fixture: adminUser
   * 
   * Proporciona un usuario administrador
   */
  adminUser: async ({}, use) => {
    await use(USERS.adminUser);
  },


  /**
   * Fixture: authenticatedPage
   * 
   * Realiza el flujo completo de login antes de la prueba
   * Útil para pruebas que requieren un usuario autenticado
   * 
   * USO:
   * test('Should navigate from dashboard', async ({ 
   *   authenticatedPage,  // Indica que queremos estar autenticado
   *   dashboardPage 
   * }) => {
   *   // Ya estamos en el dashboard, listos para navegar
   *   await dashboardPage.navigateToProjects();
   * });
   */
  authenticatedPage: async ({ page, loginPage, user }, use) => {
    // Navegar a login
    await loginPage.navigateTo('/login');
    
    // Realizar login con usuario válido
    await loginPage.performLogin(user.email, user.password);
    
    // Esperar a que el dashboard cargue
    await page.waitForURL('**/dashboard', { timeout: 30000 });
    
    // Ejecutar el test
    await use();
    
    // Cleanup: Logout después de la prueba (si es necesario)
    // const dashboardPage = new DashboardPage(page);
    // await dashboardPage.performLogout();
  }
});

/**
 * EJEMPLOS DE USO
 */

/**
 * EJEMPLO 1: Usando Page Objects
 * 
 * test('Login exitoso', async ({ loginPage, user }) => {
 *   await loginPage.navigateTo('/login');
 *   await loginPage.performLogin(user.email, user.password);
 * });
 */

/**
 * EJEMPLO 2: Usando autenticación automática
 * 
 * test('Navigate to projects', async ({ authenticatedPage, dashboardPage }) => {
 *   // Ya estamos en el dashboard
 *   await dashboardPage.navigateToProjects();
 *   
 *   const url = await dashboardPage.getCurrentUrl();
 *   expect(url).toContain('/projects');
 * });
 */

/**
 * EJEMPLO 3: Usando usuario admin
 * 
 * test('Admin can access settings', async ({ loginPage, adminUser }) => {
 *   await loginPage.navigateTo('/login');
 *   await loginPage.performLogin(adminUser.email, adminUser.password);
 *   // ... resto de la prueba
 * });
 */

/**
 * EJEMPLO 4: Usando datos de producto
 * 
 * test('Add product to cart', async ({ 
 *   authenticatedPage, 
 *   product,
 *   productsPage 
 * }) => {
 *   // Ya estamos autenticado
 *   await productsPage.navigateTo('/products');
 *   await productsPage.addProductToCart(product.name);
 * });
 */

/**
 * VENTAJAS DE USAR FIXTURES
 * 
 * ✅ Reutilización: Define datos una vez, usa en muchas pruebas
 * ✅ Mantenimiento: Cambiar datos en un lugar afecta todas las pruebas
 * ✅ Legibilidad: El código de prueba es más limpio y fácil de entender
 * ✅ Setup/Teardown: Los fixtures manejan automáticamente setup y cleanup
 * ✅ Composición: Combina múltiples fixtures para casos complejos
 * ✅ Consistencia: Todos los tests usan los mismos datos
 */

// Re-exporta expect para que esté disponible
export { expect } from '@playwright/test';
