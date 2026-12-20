describe('Catálogo E2E', () => {
  it('muestra el catálogo con el resumen de copias', () => {
    cy.visit('/')
    cy.contains('h1', 'Catálogo').should('be.visible')
    cy.contains('dt', 'Títulos').next('dd').should('have.text', '20')
    cy.contains('dt', 'Copias disponibles').next('dd').should('have.text', '20')
    cy.contains('dt', 'Copias prestadas').next('dd').should('have.text', '9')
    cy.contains('h2', 'Novela').should('be.visible')
    cy.contains('h2', 'Cuento').should('be.visible')
  })

  it('filtra por género y actualiza la URL y el resumen', () => {
    cy.visit('/')
    cy.contains('button', 'Cuento').click()

    cy.url().should('include', '?genero=Cuento')
    cy.contains('button', 'Cuento').should('have.attr', 'aria-pressed', 'true')
    cy.contains('dt', 'Títulos').next('dd').should('have.text', '3')
    cy.contains('a', 'Ficciones').should('be.visible')
    cy.contains('a', 'Cien años de soledad').should('not.exist')

    cy.contains('button', 'Todos').click()
    cy.url().should('not.include', 'genero=')
    cy.contains('a', 'Cien años de soledad').should('be.visible')
  })

  it('muestra un máximo de 10 libros por género y permite paginar', () => {
    cy.visit('/?genero=Novela')
    cy.contains('Mostrando 1–10 de 13').should('be.visible')
    cy.get('a[href^="/libros/"]').should('have.length', 10)
    cy.contains('button', 'Anterior').should('be.disabled')

    cy.contains('button', 'Siguiente').click()
    cy.contains('Mostrando 11–13 de 13').should('be.visible')
    cy.get('a[href^="/libros/"]').should('have.length', 3)
    cy.contains('a', 'La sombra del viento').should('be.visible')
    cy.contains('button', 'Siguiente').should('be.disabled')

    cy.contains('button', 'Anterior').click()
    cy.contains('Mostrando 1–10 de 13').should('be.visible')
  })

  it('avisa cuando el género del filtro no tiene libros', () => {
    cy.visit('/?genero=Terror')
    cy.contains('No hay libros del género “Terror”.').should('be.visible')
  })
})
