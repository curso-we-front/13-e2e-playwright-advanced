const { test: base } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage')

/**
 * Fixture de autenticación.
 * Extiende el test base con una página pre-autenticada.
 *
 * Uso en los tests:
 *   const { test } = require('../fixtures/auth')
 *   test('algo que requiere auth', async ({ authenticatedPage }) => { ... })
 */
const test = base.extend({
  /**
   * authenticatedPage: igual que `page` pero con sesión ya iniciada.
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page)
    await loginPage.login('admin@test.com', 'password')

    // Espera a que el login termine (la URL cambia)
    await page.waitForURL(/\/(dashboard|articles)/)

    // Cede el control al test con la página autenticada
    await use(page)

    // Cleanup: cierra la sesión (opcional)
    // await page.goto('/logout')
  },
})

const { expect } = base
module.exports = { test, expect }
