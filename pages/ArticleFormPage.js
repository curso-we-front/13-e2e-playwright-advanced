/**
 * Page Object para el formulario de creación/edición de artículo.
 */
class ArticleFormPage {
  constructor(page) {
    this.page = page
    this.titleInput = page.getByLabel('Título')
    this.contentInput = page.getByLabel('Contenido')
    this.authorInput = page.getByLabel('Autor')
    this.submitButton = page.getByRole('button', { name: /guardar/i })
  }

  async goto() {
    await this.page.goto('/articles/new')
  }

  /**
   * Rellena el formulario con los datos proporcionados.
   * @param {{ title: string, content: string, author: string }} data
   */
  async fill({ title, content, author }) {
    if (title) await this.titleInput.fill(title)
    if (content) await this.contentInput.fill(content)
    if (author) await this.authorInput.fill(author)
  }

  async submit() {
    await this.submitButton.click()
  }

  /**
   * Rellena y envía el formulario en un solo paso.
   */
  async fillAndSubmit(data) {
    await this.fill(data)
    await this.submit()
  }
}

module.exports = { ArticleFormPage }
