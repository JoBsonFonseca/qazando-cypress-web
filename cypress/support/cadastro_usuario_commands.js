Cypress.Commands.add('PreencheNome', (name) =>{
    cy.get('#user').type(name)
})
Cypress.Commands.add('PreencheEmail', (email) =>{
    cy.get('#email').type(email)
})
Cypress.Commands.add('PreencheSenha', (senha) => {
  cy.get('#password').type(senha)
})
Cypress.Commands.add('ClicarCadastrar', () =>{
   cy.get('#btnRegister').click()
})
Cypress.Commands.add('ValidaCadastro', (name) =>{
   cy.get('#swal2-title')
        .should('have.text', 'Cadastro realizado!')
        .should('be.visible')
    cy.get('#swal2-html-container')
        .should('have.text', `Bem-vindo ${name}`)
})
Cypress.Commands.add('ValidarErroCadastro', (mensagem) =>{
    cy.get('#errorMessageFirstName')
            .should('have.text', mensagem)
            .should("be.visible")
})