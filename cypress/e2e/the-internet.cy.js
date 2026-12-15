describe('The Internet - Comparative E2E Suite (Cypress)', () => {
  it('Scenario 1: Form Authentication (/login)', () => {
    cy.visit('/login');

    // Negative login check
    cy.get('#username').clear().type('invalid_user');
    cy.get('#password').clear().type('wrong_password');
    cy.get('button[type="submit"]').click();

    cy.url().should('match', /\/login$/);
    cy.get('#flash')
      .should('be.visible')
      .and('contain.text', 'Your username is invalid!');

    // Valid login check
    cy.get('#username').clear().type('tomsmith');
    cy.get('#password').clear().type('SuperSecretPassword!');
    cy.get('button[type="submit"]').click();

    cy.url().should('match', /\/secure$/);
    cy.get('h2').should('contain.text', 'Secure Area');
    cy.get('#flash')
      .should('be.visible')
      .and('contain.text', 'You logged into a secure area!');
    cy.get('a[href="/logout"]').should('be.visible');

    // Logout check
    cy.get('a[href="/logout"]').click();
    cy.url().should('match', /\/login$/);
    cy.get('#flash')
      .should('be.visible')
      .and('contain.text', 'You logged out of the secure area!');
  });

  it('Scenario 2: Dynamic Loading (/dynamic_loading/2)', () => {
    cy.visit('/dynamic_loading/2');

    // Example 2 renders #finish only after the async loading completes
    cy.get('#finish').should('not.exist');

    cy.get('#start button').click();
    cy.get('#loading').should('be.visible');

    cy.get('#finish h4', { timeout: 20000 })
      .should('be.visible')
      .and('have.text', 'Hello World!');
    cy.get('#loading').should('not.be.visible');
  });

  it('Scenario 3: Add/Remove Elements (/add_remove_elements/)', () => {
    cy.visit('/add_remove_elements/');

    cy.get('#elements button.added-manually').should('have.length', 0);

    // Add 3 elements
    for (let i = 0; i < 3; i += 1) {
      cy.get('button[onclick="addElement()"]').click();
    }
    cy.get('#elements button.added-manually')
      .should('have.length', 3)
      .first()
      .should('have.text', 'Delete');

    // Remove 2 elements
    cy.get('#elements button.added-manually').first().click();
    cy.get('#elements button.added-manually').first().click();
    cy.get('#elements button.added-manually').should('have.length', 1);

    // Remove remaining element
    cy.get('#elements button.added-manually').first().click();
    cy.get('#elements button.added-manually').should('have.length', 0);
  });

  it('Scenario 4: Checkboxes (/checkboxes)', () => {
    cy.visit('/checkboxes');

    cy.get('#checkboxes input[type="checkbox"]').should('have.length', 2);

    // Verify initial state
    cy.get('#checkboxes input[type="checkbox"]').eq(0).should('not.be.checked');
    cy.get('#checkboxes input[type="checkbox"]').eq(1).should('be.checked');

    // Toggle both checkboxes
    cy.get('#checkboxes input[type="checkbox"]').eq(0).check();
    cy.get('#checkboxes input[type="checkbox"]').eq(1).uncheck();

    cy.get('#checkboxes input[type="checkbox"]').eq(0).should('be.checked');
    cy.get('#checkboxes input[type="checkbox"]').eq(1).should('not.be.checked');

    // Restore original state
    cy.get('#checkboxes input[type="checkbox"]').eq(0).uncheck();
    cy.get('#checkboxes input[type="checkbox"]').eq(1).check();

    cy.get('#checkboxes input[type="checkbox"]').eq(0).should('not.be.checked');
    cy.get('#checkboxes input[type="checkbox"]').eq(1).should('be.checked');
  });
});
