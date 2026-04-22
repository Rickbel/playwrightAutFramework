import { Page } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Clase DashboardPage
 * 
 * Esta clase representa la página del Dashboard de Parallel Careers.
 * Después de un login exitoso, el usuario es redirigido a esta página.
 * Contiene todos los métodos necesarios para interactuar con los
 * elementos del Dashboard y navegar a diferentes secciones de la aplicación.
 * 
 * Hereda de BasePage para acceder a métodos comunes.
 */
export class DashboardPage extends BasePage {
  // Selectores CSS para los elementos del Dashboard
  // Estos selectores deben ser actualizados según la estructura HTML real de la aplicación
  
  /** Selector para el título del dashboard (verificación de login exitoso) */
  private readonly dashboardTitle = 'p:has-text("Join ParallelStaff and")'; 
  
  /** Selector para el botón/enlace del menú "Clients" */
  private readonly dreamJobText = 'span:has-text("Your Dream Job")';
  
  /** Selector para el botón de logout 
  // Reemplazado XPath frágil por un selector Playwright más robusto
  private readonly logoutButton = '#root > header > div > div.navbar-collapsed > ul > li:nth-child(2) > div > div > ul > li:nth-child(2) > a';

  /** Selector para el usuario actual mostrado en la página */
 // private readonly currentUserDisplay = '.user-profile';
  

  /**
   * Constructor de DashboardPage
   * @param page - Objeto Page de Playwright
   */
  constructor(page: Page) {
    // Llama al constructor de la clase padre (BasePage)
    super(page);
  }

  /**
   * Método para verificar que el login fue exitoso
   * Verifica que el título del dashboard sea visible
   * 
   * @returns - true si el dashboard se cargó correctamente, false si no
   */
  async isDashboardVisible(): Promise<boolean> {
    // Verifica si el título del dashboard es visible
    return await this.isElementVisible(this.dashboardTitle);
  }

  /**
   * Método para obtener el mensaje de bienvenida
   * Útil para verificar que el usuario correcto ha iniciado sesión
   * 
   * @returns - El texto del mensaje de bienvenida
   */


  /**
   * Método para verificar que el usuario está en la URL correcta del dashboard
   * 
   * @returns - true si la URL actual es la del dashboard
   */
  async isOnDashboardUrl(): Promise<boolean> {
    // Obtiene la URL actual de la página
    const currentUrl = await this.getCurrentUrl();
    
    // Verifica si la URL contiene '/dashboard'
    return currentUrl.includes('/job-openings');
  }

  /**
   * Método para verificar que un elemento del menú es visible
   * Útil para validar que el menú está completamente cargado
   * 
   * @returns - true si el menú de clientes es visible
   */
  async isOnCareersHP(): Promise<boolean> {
    // Verifica si el enlace de clientes es visible
    return await this.isElementVisible(this.dreamJobText);
  }
}
