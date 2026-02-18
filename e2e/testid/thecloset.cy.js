describe('The closet tests', () => {

    it('Should login', () => {
        cy.visit('https://thecloset.raimokivi.ee/login')
        cy.get("#name").type('raimo')
        cy.get("#password").type('Mmeessi1')
        cy.contains('button', 'Login').click()
    })

    it("Should register", () => {
        cy.visit('https://thecloset.raimokivi.ee/register');
        cy.get("#name").type('TestUsear')
        cy.get("#email").type("testuser@raimokivi.ee")
        cy.get("#password").type("TestUser1")
        cy.get("#passwordCheck").type("TestUser1")
        cy.contains('button', 'Register').click()
    })

    it('Should create a tag', () => {
        cy.visit('https://thecloset.raimokivi.ee/login')
        cy.contains('button', 'Login').click()
        cy.get("#name").type('TestUsear')
        cy.get("#password").type('TestUser1')
        cy.contains('button', 'Login').click()
        cy.contains('button', '+').click()
        cy.get('#tag-name-input').should('be.visible').type('Casual')
        cy.contains('button.bg-TagsBackground', 'Add').click()
    })

    it('Should delete a tag', () => {
        cy.visit('https://thecloset.raimokivi.ee/login')
        cy.contains('button', 'Login').click()
        cy.get("#name").type('TestUsear')
        cy.get("#password").type('TestUser1')
        cy.contains('button', 'Login').click()
        cy.get('button.tag-container-remove').should('be.visible')
       
        cy.get("button.tag-container-remove").click()
    })

    it('Should select a tag', () => {
        cy.visit('https://thecloset.raimokivi.ee/login')
        cy.contains('button', 'Login').click()
        cy.get("#name").type('TestUsear')
        cy.get("#password").type('TestUser1')
        cy.contains('button', 'Login').click()
       
        cy.get("button.tag-container-select").click()
    })
})