import { Page } from '@playwright/test';

/**
 * Clase Base para Page Objects
 * 
 * Esta clase actúa como padre para todas las clases de Page Objects.
 * Contiene métodos comunes y reutilizables que pueden ser utilizados
 * por cualquier página de la aplicación.
 * 
 * Beneficios:
 * - Evita duplicación de código
 * - Centraliza comportamientos comunes
 * - Facilita el mantenimiento
 */
export class BasePage {
  // Declaración de la variable 'page' que representa la página actual del navegador
  protected page: Page;

  /**
   * Constructor de BasePage
   * @param page - Objeto Page de Playwright que representa la página actual
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Método para navegar a una URL específica
   * @param url - URL a la cual navegar
   */
  async navigateTo(url: string): Promise<void> {
    // Navega a la URL proporcionada
    await this.page.goto(url);
  }

  /**
   * Método para hacer clic en un elemento
   * @param selector - Selector CSS del elemento a hacer clic
   */
  async click(selector: string): Promise<void> {
    const mapped = this.mapSelector(selector);
    const locator = this.page.locator(mapped);
    // Espera a que el elemento esté visible antes de hacer clic
    await locator.waitFor({ state: 'visible' });
    // Realiza el clic en el elemento usando locator (más robusto)
    await locator.click();
  }

  /**
   * Método para llenar un campo de texto
   * @param selector - Selector CSS del campo de entrada
   * @param text - Texto a ingresar en el campo
   */
  async fillInput(selector: string, text: string): Promise<void> {
    const mapped = this.mapSelector(selector);
    const locator = this.page.locator(mapped);
    // Espera a que el campo esté visible
    await locator.waitFor({ state: 'visible' });
    // Llena el campo con el texto proporcionado
    await locator.fill(text);
  }

  /**
   * Método para obtener el texto de un elemento
   * @param selector - Selector CSS del elemento
   * @returns - El texto contenido en el elemento
   */
  async getText(selector: string): Promise<string | null> {
    const mapped = this.mapSelector(selector);
    const locator = this.page.locator(mapped);
    // Espera a que el elemento esté visible
    await locator.waitFor({ state: 'visible' });
    // Obtiene y retorna el contenido de texto del elemento
    return await locator.textContent();
  }

  /**
   * Método para verificar si un elemento es visible
   * @param selector - Selector CSS del elemento
   * @returns - true si el elemento es visible, false si no
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      // Intenta esperar a que el elemento sea visible
      const mapped = this.mapSelector(selector);
      await this.page.locator(mapped).waitFor({ timeout: 5000, state: 'visible' });
      // Si la espera es exitosa, retorna true
      return true;
    } catch {
      // Si hay un error (timeout), retorna false
      return false;
    }
  }

  async waitForEnabled(selector: string, timeout = 10000): Promise<void> {
    const mapped = this.mapSelector(selector);
    const locator = this.page.locator(mapped);
    await locator.waitFor({ timeout, state: 'visible' });
    const elementHandle = await locator.elementHandle({ timeout });
    if (!elementHandle) {
      throw new Error(`Elemento no encontrado: ${selector}`);
    }
    await this.page.waitForFunction(
      (element: any) => !element.hasAttribute('disabled'),
      elementHandle,
      { timeout }
    );
  }

  /**
   * Método para obtener la URL actual de la página
   * @returns - La URL actual
   */
  async getCurrentUrl(): Promise<string> {
    // Retorna la URL de la página actual
    return this.page.url();
  }

  /**
   * Método para esperar a una navegación
   * Esta función es útil cuando se espera que ocurra una redirección
   */
  async waitForNavigation(): Promise<void> {
    // Espera a que ocurra una navegación/redirección
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Mapea selectores que son XPaths puros a un prefijo aceptado por Playwright
   * y deja intactos los selectores que ya utilizan prefijos como `xpath=` o `text=`.
   */
  private mapSelector(selector: string): string {
    const s = selector.trim();
    if (s.startsWith('xpath=') || s.startsWith('text=') || s.startsWith('css=')) {
      return s;
    }
    // Si el selector empieza con '/' o '//' se trata como XPath absoluto
    if (s.startsWith('//') || s.startsWith('/')) {
      return `xpath=${s}`;
    }
    // De lo contrario se asume CSS o el formato por defecto de Playwright
    return s;
  }
}
