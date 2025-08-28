describe('Pagina de login', () => {
    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app');
        cy.get('[data-test="login-button"]').click();
        cy.intercept('POST', 'https://adopet-api-i8qu.onrender.com/adotante/login', {
            statusCode: 400, }).as('stubPost');
    });

    it('Deve deixar os campos de login em branco e clicar em logar', () => {
        cy.get('[data-test="submit-button"]').click();
        cy.contains('É necessário informar um endereço de email').should('be.visible');
        cy.contains('Insira sua senha').should('be.visible');
    });

    it('Deve inserir um email inválido e clicar em logar', () => {
        cy.get('[data-test="input-loginEmail"]').type('emailinvalido!email');
        cy.get('[data-test="submit-button"]').click();
        cy.contains('Por favor, verifique o email digitado').should('be.visible');
    });

    it('Deve inserir uma senha inválida e clicar em logar', () => {
        cy.login('larissa@gmail.com', 'Senha1234')
        cy.contains('Falha no login. Consulte suas credenciais.').should('be.visible');
    });

    it('Deve falhar mesmo que os campos estejam preenchidos corretamente', () => {
        cy.login('larissa@gmail.com', 'Senha123')
        cy.wait('@stubPost')
        cy.contains('Falha no login. Consulte suas credenciais.').should('be.visible');
    });
});