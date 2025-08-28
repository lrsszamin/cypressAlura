describe('Api Adopet', () => {
    it('Mensagens da API', () => {
        cy.request({
            method: 'GET',
            url: 'https://adopet-api-i8qu.onrender.com/mensagem/c47efdfd-2370-4613-9431-5d203d0a514e',
            headers: 
                {"authorization": Cypress.env("authorization")}
        }).then((response) => {
            expect(response.status).to.be.equal(200)
            expect(response.body).is.not.empty
            expect(response.body).to.have.property('msg')
        })
    })
})