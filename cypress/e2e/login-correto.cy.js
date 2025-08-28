describe('Pagina de login', () => {
    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve preencher os campos de login corretamente e autenticar o usuario na pagina', () => {
        cy.login('larissa@gmail.com', 'Senha123')
        cy.url().should('include', '/home');
        cy.get('.home > :nth-child(1)').should('be.visible');
    });
});