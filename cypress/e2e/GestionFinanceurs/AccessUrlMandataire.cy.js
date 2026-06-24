describe("Vérifier les droits d'accès du mandataire", () => {
    let financeurId = '';
    let mandataireEmail = '';

    it('Tester les droit d\'accés réfusé au mandataire dans gestion financeurs', () => {
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;
            cy.get('a[href*="/crm/financeur"]').first().click({force: true });
            cy.fixture('financeur').then((financeur) => {
                const financeurvaliddata = financeur.validdata;

                cy.get('input[type=search]').clear().type(financeurvaliddata.libelle);
                cy.get('table tbody tr').first().within(() => {
                    cy.get('a[href*="/crm/financeur/"]').invoke('attr', 'href').then((href) => {
                        const match = href.match(/\/financeur\/(\d+)/);
                        if (match) financeurId = match[1];
                    });

                });

                cy.get('a[href*="/crm/financeur"]').first().click({force: true });
                cy.get('[title="Voir détails"]').should('be.visible');
                cy.get('[title="Modifier"]').should('not.be.exist');
                cy.get('button.btn-transparent').should('not.be.exist');
                cy.contains('Ajouter un financeur').should('not.be.exist');
                cy.get('i[data-bs-target="#contactListModal"]').should('be.visible').click({ force: true });
                cy.wait(800);
                cy.get('.btn-close:visible').click();
                cy.wait(500);


                cy.then(() => {
                    expect(financeurId).to.not.be.empty;

                    const urlsToTest = [
                        `/crm/financeur/ajouter`,
                        `/crm/financeur/${financeurId}/modifier`,
                        `/crm/financeur/${financeurId}/contact-financeur/ajouter`,
                        `/crm/type-financeur`,
                        `/crm/type-financeur/ajouter`,
                    ];

                    urlsToTest.forEach((url) => {
                        cy.visit(url, { failOnStatusCode: false });
                        cy.contains('Accès refusé ou page non trouvée').should('be.visible');
                        cy.log('Le mandataire n\'a pas accès à cette interface');
                    });
                });
            });
        });
    });

});
