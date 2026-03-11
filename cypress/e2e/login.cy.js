const auth = require('../fixtures/auth.json')

describe('Login',() =>{

    const tamanhotela =['samsung-s10', 'iphone-x', 'iphone-5', 'ipad-2', 'macbook-16']
        tamanhotela.forEach(tamanho =>{
      beforeEach(() =>{
        cy.viewport(tamanho)
         cy.visit('/login')
    })
    
    it(`Login com sucesso - ${tamanho}`, () =>{
        cy.get('#user').type(auth.user)
        cy.get('#password').type(auth.password)
        cy.get('#btnLogin').click()
        cy.get('#swal2-html-container')
            .should('have.text', `Olá, ${auth.user}`)
            .should('be.visible')
    })
      
    it(`Login com e-mail vazio - ${tamanho}`,() =>{
        cy.get('#password').type(auth.password)
        cy.get('#btnLogin').click()
        cy.get('.invalid_input')
            .should('have.text','E-mail inválido.')
            .should('be.visible')
    })
    
    it(`Login com senha vazia - ${tamanho}`,() =>{
        cy.get('#user').type(auth.user)
        cy.get('#btnLogin').click()
        cy.get('.invalid_input')
            .should('have.text','Senha inválida.')
            .should('be.visible')
        cy.wait(5000)
    })
       it(`Login com senha invalida < 5 digitos - ${tamanho}`,() =>{
        cy.get('#user').type('jobson@gmail.com')
        cy.get('#password').type('joBs')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input')
            .should('have.text','Senha inválida.')
            .should('be.visible')
    })
    })
})