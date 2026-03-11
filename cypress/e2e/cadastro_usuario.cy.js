/// <reference types="cypress" />
import { faker } from '@faker-js/faker';


describe("Cadastro de usuário", () => {
    beforeEach(() => {
        cy.visit('/register')
    })

    it('Cadastro com sucesso', () => {
        const name = faker.person.fullName()
        cy.PreencheNome(name)
        cy.PreencheEmail(faker.internet.email())
        cy.PreencheSenha(faker.internet.password({ length: 6 }))
        cy.ClicarCadastrar()
        /// Validar mensagem de bem vindo
        cy.ValidaCadastro(name)
    })

    it('Cadastro com nome vazio', () => {
        cy.PreencheEmail(faker.internet.email())
        cy.PreencheSenha(faker.internet.password({ length: 6 }))
        cy.ClicarCadastrar()
        cy.ValidarErroCadastro('O campo nome deve ser prenchido')
    })

    it('Cadastro com e-mail vazio', () => {
        const name = faker.person.fullName()
        cy.PreencheNome(name)
        cy.PreencheSenha(faker.internet.password({ length: 6 }))
        cy.ClicarCadastrar()
        cy.ValidarErroCadastro('O campo e-mail deve ser prenchido corretamente')
    })

    it('Cadastro com senha vazia', () => {
        const name = faker.person.fullName()
        cy.PreencheNome(name)
        cy.PreencheEmail(faker.internet.email())
        cy.ClicarCadastrar()
        cy.ValidarErroCadastro('O campo senha deve ter pelo menos 6 dígitos')
    })
    //sem o dominio
    it('Cadastro com e-mail invalido', () => {
        const name = faker.person.fullName()
        cy.PreencheNome(name)
        cy.PreencheEmail(faker.internet.password({ length: 12 }))
        cy.PreencheSenha(faker.internet.password({ length: 6 }))
        cy.ClicarCadastrar()
        cy.ValidarErroCadastro('O campo e-mail deve ser prenchido corretamente')
    })

    it('Cadastro com senha invalida < 5 digitos', () => {
        const name = faker.person.fullName()
        cy.PreencheNome(name)
        cy.PreencheEmail(faker.internet.email())
        cy.PreencheSenha(faker.internet.password({ length: 4 }))
        cy.ClicarCadastrar()
        cy.ValidarErroCadastro('O campo senha deve ter pelo menos 6 dígitos')
    })
})
