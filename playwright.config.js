const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './tests',
  // Tiempo máximo de espera por test
  timeout: 30_000,
  // Cuántas veces reintentar un test fallido en CI
  retries: process.env.CI ? 2 : 0,
  // Ejecutar en paralelo (false para ver el orden)
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    // URL base — los tests pueden usar page.goto('/articles') en lugar de la URL completa
    baseURL: 'http://localhost:5173',

    // Guardar screenshots solo cuando el test falla
    screenshot: 'only-on-failure',

    // Guardar video solo cuando el test falla
    video: 'retain-on-failure',

    // Guardar trace para depuración (abre con: npx playwright show-trace)
    trace: 'on-first-retry',
  },

  // Navegadores donde ejecutar los tests
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    // Descomenta para testear en más navegadores:
    // { name: 'firefox', use: { browserName: 'firefox' } },
    // { name: 'webkit', use: { browserName: 'webkit' } },
  ],

  // Arrancar el servidor de desarrollo antes de los tests
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:5173',
  //   reuseExistingServer: !process.env.CI,
  // },
})
