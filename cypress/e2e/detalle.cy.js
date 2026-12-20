describe('Detalle de libro E2E', () => {
  it('navega al detalle y lista a los usuarios con copias prestadas', () => {
    cy.visit('/?genero=Novela')
    cy.contains('a', 'Cien años de soledad').click()

    cy.url().should('include', '/libros/li-1')
    cy.contains('h1', 'Cien años de soledad').should('be.visible')
    cy.contains('ISBN 978-0307474728').should('be.visible')
    cy.contains('dt', 'Disponibles').next('dd').should('have.text', '1')
    cy.contains('dt', 'Prestadas').next('dd').should('have.text', '2')

    cy.contains('h2', 'Usuarios con copias prestadas').should('be.visible')
    cy.contains('li', 'Ana Pérez').should('contain', 'ana.perez@duocuc.cl')
    cy.contains('li', 'Carla Gómez').should('contain', 'devolver el 2026-12-31')
  })

  it('vuelve al catálogo conservando el filtro de género', () => {
    cy.visit('/?genero=Novela')
    cy.contains('a', 'Rayuela').click()
    cy.contains('h1', 'Rayuela').should('be.visible')

    cy.contains('button', 'Volver').click()
    cy.url().should('include', '?genero=Novela')
    cy.contains('button', 'Novela').should('have.attr', 'aria-pressed', 'true')
  })

  it('marca como vencido un préstamo atrasado', () => {
    cy.visit('/libros/li-3')
    cy.contains('h1', 'Ficciones').should('be.visible')
    cy.contains('li', 'Bruno Díaz').within(() => {
      cy.contains('span', 'vencido').should('be.visible')
    })
  })

  it('indica cuando nadie tiene copias del libro', () => {
    cy.visit('/libros/li-7')
    cy.contains('h1', 'La casa de los espíritus').should('be.visible')
    cy.contains('Nadie tiene copias de este libro en este momento.').should('be.visible')
  })

  it('muestra un aviso si el libro no existe y permite volver', () => {
    cy.visit('/libros/no-existe')
    cy.contains('Libro no encontrado.').should('be.visible')
    cy.contains('a', 'Volver al catálogo').click()
    cy.contains('h1', 'Catálogo').should('be.visible')
  })

  it('redirige rutas desconocidas al catálogo', () => {
    cy.visit('/ruta-inexistente')
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
    cy.contains('h1', 'Catálogo').should('be.visible')
  })
})
