import { Page } from '@playwright/test';
import { BasePage } from './basePage';


/**
 * Clase LoginPage
 * 
 * Esta clase representa la página de login de Parallel Plus.
 * Contiene todos los métodos necesarios para interactuar con
 * los elementos de la página de login y realizar acciones
 * como ingresar credenciales y hacer clic en el botón de login.
 * 
 * Hereda de BasePage para acceder a métodos comunes.
 */
export class LoginPage extends BasePage {
  // Selectores CSS para los elementos de la página de login
  // Estos selectores deben ser actualizados según la estructura HTML real de la aplicación
  
  /** Selector para el campo de entrada de usuario/email */
  private readonly emailInput = 'input[type="email"]'; 
  
  /** Selector para el campo de entrada de contraseña */
  private readonly passwordInput = 'input[type="password"]';

  /** Selector para recaptcha iframe */
  private readonly recaptchaFrame = 'iframe[src*="recaptcha"]';

  /** Selector para el checkbox de recaptcha dentro del iframe */
  private readonly recaptchaAnchor = '#recaptcha-anchor';

  /** Selector para el botón de login */
  private readonly loginButton = 'button:has-text("Send me the code")';

  /** Selector para el botón de continue, despues del login */
  private readonly continueButton = 'button:has-text("Continue")';

  /** Selector para el campo de entrada de verification code */
  private readonly verificationCodeInput = 'input[name="verificationCode"]'; 

  /** Selector para el botón de verify code, despues del login */
  private readonly verifyCodeButton = 'button:has-text("Verify code")';
  
  /** Selector para el mensaje de error de login */
  private readonly errorMessage = '#notistack-snackbar';
  
/** Selector para un elemento estable en la página de login */
  private readonly loginTitle = 'input[type="email"], input[name="email"]';
  


  /**
   * Constructor de LoginPage
   * @param page - Objeto Page de Playwright
   */
  constructor(page: Page) {
    // Llama al constructor de la clase padre (BasePage)
    super(page);
  }

  /**
   * Método para ingresar el email/usuario en el campo correspondiente
   * @param email - Email o usuario a ingresar
   */
  async enterEmail(email: string): Promise<void> {
    // Llena el campo de email con el valor proporcionado
    await this.fillInput(this.emailInput, email);
  }

  /**
   * Método para ingresar la contraseña en el campo correspondiente
   * @param password - Contraseña a ingresar
   */
  async enterPassword(password: string): Promise<void> {
    // Llena el campo de contraseña con el valor proporcionado
    await this.fillInput(this.passwordInput, password);
  }

  /**
   * Método para hacer clic en el captcha si está disponible
   * Intenta interactuar con el checkbox dentro del iframe de reCAPTCHA
   */
  async clickRecaptchaSpinner(): Promise<void> {
    if (await this.isElementVisible(this.recaptchaFrame)) {
      const frameLocator = this.page.frameLocator(this.recaptchaFrame);
      await frameLocator.locator(this.recaptchaAnchor).click({ timeout: 10000 });
    }
  }

  /**
   * Método para esperara a que el boton de login este visiblem posterior hacer clic
   * Ejecuta la acción de login
   */
  async clickLoginButton(): Promise<void> {
    // Realiza un clic en el botón de login
    await this.isElementVisible(this.loginButton);
    await this.waitForEnabled(this.loginButton);
    await this.click(this.loginButton);
  }

  /**
   * Método hacer click en el boton Continue
   * despues del login se hara envio de un codigo de verificacion al correo, este metodo es para hacer click en el boton continue despues de ingresar el codigo
   */
  async clickContinueButton(): Promise<void> {
    // Realiza un clic en el botón de continue
    await this.waitForEnabled(this.continueButton);
    await this.click(this.continueButton);
  }

  /**
   * Método hacer ingresar el codigo de verificacion
   * despues del login se hara envio de un codigo de verificacion al correo, este metodo es para ingresar el codigo de verificacion
   */
  async enterVerificationCode(code: string): Promise<void> {
    // Llena el campo de código de verificación con el valor proporcionado
    await this.fillInput(this.verificationCodeInput, code);
  }

  /**
   * Método esperar al boton a ser visible despues de ingresar el codigo de verificacion y hacer click en el boton de verify code
   */
  async clickVerifyCodeButton(): Promise<void> {
    // Realiza un clic en el botón de verify code
    await this.isElementVisible(this.verifyCodeButton);
    await this.waitForEnabled(this.verifyCodeButton);
    await this.click(this.verifyCodeButton);
  }

  /**
   * Método para realizar el login completo en una sola llamada
   * Combina: ingresar email, ingresar contraseña y hacer clic en login
   * 
   * @param email - Email/usuario válido
   * @param password - Contraseña válida
   */
  async performLogin(email: string, password: string): Promise<void> {
    // Ingresa el email
    await this.enterEmail(email);
    
    // Ingresa la contraseña
    await this.enterPassword(password);

    //Hace clic en el captcha spinner
    await this.clickRecaptchaSpinner();

    // Espera a que el botón de login esté visible antes de hacer clic
    await this.isElementVisible(this.loginButton);
    
    // Hace clic en el botón de login
    await this.clickLoginButton();

    // Espera a que el botón de continue esté visible y hace clic
    await this.clickContinueButton();

    //Ingresa el código de verificación (en un escenario real, este código se obtendría dinámicamente, aquí se asume que es '123456' para pruebas)
    await this.enterVerificationCode('123456');

    // Hace clic en el botón de verify code
    await this.clickVerifyCodeButton();

    // Espera a que se complete la navegación después del login
    await this.waitForNavigation();
  }

  /**
   * Método para obtener el mensaje de error mostrado en la página
   * Útil para validar errores de login fallido
   * 
   * @returns - El texto del mensaje de error, o null si no existe
   */
  async getErrorMessage(): Promise<string | null> {
    // Obtiene el contenido de texto del elemento de error
    return await this.getText(this.errorMessage);
  }

  /**
   * Método para verificar si la página de login está visible
   * Verifica que el título de login sea visible
   * 
   * @returns - true si el título de login es visible, false si no
   */
  async isLoginPageVisible(): Promise<boolean> {
    // Verifica si el título de login está visible
    return await this.isElementVisible(this.loginTitle);
  }

  /**
   * Método para verificar si hay un mensaje de error visible
   * @returns - true si hay un mensaje de error visible, false si no
   */
  async isErrorMessageVisible(): Promise<boolean> {
    // Verifica si el elemento de error es visible
    return await this.isElementVisible(this.errorMessage);
  }
}

