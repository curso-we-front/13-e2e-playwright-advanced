const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage')

test.describe('Login', () => {
  let loginPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.goto()
  })

  test('muestra el formulario de login', async ({ page }) => {
    await expect(loginPage.emailInput).toBeVisible()
    await expect(loginPage.passwordInput).toBeVisible()
    await expect(loginPage.submitButton).toBeVisible()
  })

  test('login con credenciales válidas redirige al dashboard', async ({ page }) => {
    await loginPage.login('admin@test.com', 'password')
    // Después del login exitoso, la URL debe cambiar
    await expect(page).toHaveURL(/\/(dashboard|articles)/)
  })

  test('login con credenciales inválidas muestra error', async ({ page }) => {
    await loginPage.login('noexiste@test.com', 'wrongpassword')
    // TODO: verifica que aparece el mensaje de error
    // const error = await loginPage.expectError()
    // await expect(error).toBeVisible()
  })

  test('el campo contraseña oculta el texto', async ({ page }) => {
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password')
  })
})
