# 13 — E2E con Playwright: Flujos Completos y Page Objects

## Objetivo

Testear flujos completos de usuario (login → crear → verificar) y organizar los tests con el patrón Page Object Model para que sean mantenibles.

## El problema de los E2E sin organización

```js
// Sin Page Objects — frágil y duplicado 😞
test('login', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill('admin@test.com')
  await page.getByLabel('Contraseña').fill('password')
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
})

test('crear artículo', async ({ page }) => {
  // Primero hace login (código duplicado)
  await page.goto('/login')
  await page.getByLabel('Email').fill('admin@test.com')
  // ... 10 líneas más para el login ...
  // Luego crea el artículo
})
```

## Page Object Model

```js
// pages/LoginPage.js — encapsula la interacción con la página de login
class LoginPage {
  constructor(page) {
    this.page = page
    this.emailInput = page.getByLabel('Email')
    this.passwordInput = page.getByLabel('Contraseña')
    this.submitButton = page.getByRole('button', { name: 'Iniciar sesión' })
  }

  async goto() { await this.page.goto('/login') }

  async login(email, password) {
    await this.goto()
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.submitButton.click()
  }
}

// Uso en los tests:
test('login con credenciales válidas', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.login('admin@test.com', 'password')
  await expect(page).toHaveURL('/dashboard')
})
```

## Tareas

### Tarea 1 — Page Objects (`pages/`)
Crea Page Objects para:
- `LoginPage` — email, password, submit, mensaje de error
- `ArticlesPage` — lista de artículos, búsqueda, botón "Nuevo"
- `ArticleFormPage` — campos title, content, author, botón guardar

### Tarea 2 — Fixture de autenticación (`fixtures/auth.js`)
Playwright permite crear fixtures reutilizables:
```js
// Fixture que pre-autentica al usuario antes del test
const { test: base } = require('@playwright/test')

const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page)
    await loginPage.login('admin@test.com', 'password')
    await use(page) // el test recibe la página ya autenticada
  },
})

// Uso:
test('crear artículo requiere auth', async ({ authenticatedPage }) => {
  // authenticatedPage ya tiene sesión iniciada
})
```

### Tarea 3 — Flujo completo: crear y verificar artículo
```js
test('crear un artículo aparece en el listado', async ({ authenticatedPage: page }) => {
  const form = new ArticleFormPage(page)
  await form.goto()
  await form.fill({
    title: `Test Article ${Date.now()}`, // título único para no colisionar
    content: 'Contenido del artículo de prueba end-to-end.',
    author: 'Test User',
  })
  await form.submit()

  // Verifica que redirigió al listado
  await expect(page).toHaveURL('/articles')

  // Verifica que el artículo aparece
  await expect(page.getByText(`Test Article`)).toBeVisible()
})
```

### Tarea 4 — Tests en múltiples navegadores
El `playwright.config.js` ya está configurado para Chromium.  
Descomenta Firefox y WebKit y verifica que los tests pasan en los tres.

## Estructura esperada

```
13-e2e-playwright-advanced/
├── pages/
│   ├── LoginPage.js
│   ├── ArticlesPage.js
│   └── ArticleFormPage.js
├── fixtures/
│   └── auth.js
├── tests/
│   ├── login.spec.js
│   ├── articles.spec.js
│   └── fullFlow.spec.js
├── playwright.config.js
└── package.json
```

## Criterios de evaluación

- [ ] Cada página tiene su Page Object — los selectores no se repiten en los tests
- [ ] El fixture de auth evita duplicar el código de login
- [ ] El flujo completo (crear → verificar) funciona de principio a fin
- [ ] Los tests usan `Date.now()` o UUIDs para datos únicos (evitar colisiones)
