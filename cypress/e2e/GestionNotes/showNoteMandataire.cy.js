describe(' Test vérification liste notes ', () => {
    let adminName = '';

    it('Vérifier l\'affichage des notes envoyer par l\'administrateur', () => {


        cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
            adminName = data.adminName;

        cy.get('a[href*="/crm/notes"]').first().click({ force: true });
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(adminName);
        });
    
        cy.get('#notificationIcon').click();
        cy.contains('Nouvelle note').should('be.visible');
        cy.contains(adminName).should('be.visible');

        
    });
    
});



