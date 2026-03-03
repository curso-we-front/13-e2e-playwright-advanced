const { test, expect } = require('../fixtures/auth')
const { ArticleFormPage } = require('../pages/ArticleFormPage')

// Estos tests usan el fixture authenticatedPage — ya tienen sesión iniciada

test.describe('Flujo completo: crear artículo', () => {
  test('crear un artículo aparece en el listado', async ({ authenticatedPage: page }) => {
    const uniqueTitle = `Test Article ${Date.now()}`
    const form = new ArticleFormPage(page)

    await form.goto()
    await form.fillAndSubmit({
      title: uniqueTitle,
      content: 'Contenido del artículo de prueba creado en un test E2E.',
      author: 'Test Author',
    })

    // Después de guardar, debería redirigir al listado
    await expect(page).toHaveURL(/\/articles/)

    // El artículo debe aparecer en el listado
    await expect(page.getByText(uniqueTitle)).toBeVisible()
  })

  test('un artículo sin título muestra error de validación', async ({ authenticatedPage: page }) => {
    const form = new ArticleFormPage(page)
    await form.goto()

    // Intenta enviar sin título
    await form.fillAndSubmit({
      content: 'Contenido sin título.',
      author: 'Test Author',
    })

    // TODO: verifica que aparece el error de validación
    // await expect(page.getByRole('alert')).toBeVisible()
  })

  test('flujo completo: crear, ver detalle, volver al listado', async ({ authenticatedPage: page }) => {
    const uniqueTitle = `Full Flow ${Date.now()}`
    const form = new ArticleFormPage(page)

    // 1. Crear el artículo
    await form.goto()
    await form.fillAndSubmit({
      title: uniqueTitle,
      content: 'Contenido para el flujo completo de navegación.',
      author: 'Flow Test',
    })

    // 2. Hacer click en el artículo para ver el detalle
    // TODO: navega al detalle y verifica los datos

    // 3. Volver al listado
    // TODO: navega de vuelta y verifica que el artículo sigue ahí
  })
})
