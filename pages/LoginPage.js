/**
 * Page Object para la página de login.
 *
 * Encapsula todos los locators y acciones de la página de login.
 * Cuando cambia la UI (un label, una URL), solo cambias aquí.
 */
class LoginPage {
  constructor(page) {
    this.page = page

    // Locators — definidos una sola vez aquí
    this.emailInput = page.getByLabel('Email')
    this.passwordInput = page.getByLabel('Contraseña')
    this.submitButton = page.getByRole('button', { name: /iniciar sesión/i })
    this.errorMessage = page.getByRole('alert')
  }

  async goto() {
    await this.page.goto('/login')
  }

  /**
   * Completa y envía el formulario de login.
   */
  async login(email, password) {
    await this.goto()
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.submitButton.click()
  }

  /**
   * Verifica que se muestra un mensaje de error.
   */
  async expectError(message) {
    await this.page.waitForSelector('[role="alert"]')
    return this.errorMessage
  }
}

module.exports = { LoginPage }
