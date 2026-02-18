describe('template spec', () => {

  it('Should add item to cart', async () => {
    await cy.visit('https://pood.telia.ee/nutitelefonid/Apple-iPhone-17-Pro-256-GB-h%C3%B5bedane/MG8G4HX%2FA')

  })
  
  it('Should search for an iphone and view its details', async () => {
    cy.visit('https://www.telia.ee/era/otsing')
    cy.maybeClick('#allowAll')
    await cy.get('#site-search').type('iPhone 17 Pro 256GB{enter}')

    await cy.wait(5000);

    cy.get("a").contains('Apple iPhone 17 Pro 256 GB').click()
  })




  it('Should go to telia and accept cookies if needed', () => {
    cy.visit('https://telia.ee')
    cy.maybeClick('#allowAll')
  })

  
  it('Should be able to go to e-pood and view phones', () => {
    cy.visit('https://telia.ee')
    cy.maybeClick('#allowAll')
    cy.contains('span.header__nav-label-inner-YncycGnY2vk-', 'E-pood').click()

    // The link navigates to https://pood.telia.ee (different origin).
    // Wrap any commands that target the new origin with cy.origin().
    cy.origin('https://pood.telia.ee', () => {
      cy.maybeClick('#allowAll')
      cy.contains('a.click-area__trigger', 'Telefonid').click()

      cy.contains('#product-group-title', 'Nutitelefonid').should('be.visible')
    })
  })

 
})  