describe('Test création financeur', () => {
    let financeurType = '';
    //22-6-later it('Créer un financeur avec des données valides', () => {
    //     cy.fixture('financeur').then((financeur) => {
    //         const financeurvaliddata = financeur.validdata;
    //         cy.wait(10000);
    //         cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
    //              financeurType = data.financeurType;
    //             cy.createFinanceur(
    //                 financeurvaliddata.libelle,
    //                 financeurType,
    //                 financeurvaliddata.fichier,
    //                 financeurvaliddata.commentaire,
    //             );
    //         });
    //     });
    //     cy.get('[id="financeur_save"]').click();
    //     cy.contains("L'ajout a été effectué avec succès").should('be.visible');
    // });
    it('Créer un financeur avec invalides type de fichier ', () => {
        cy.fixture('financeur').then((financeur) => {
            const invalidTypeFichier = financeur.invalidTypeFichier;

            cy.createFinanceur(
                invalidTypeFichier.libelle,
                financeurType,
                invalidTypeFichier.fichier,
                invalidTypeFichier.commentaire,
            );
        });

        cy.get('[id="financeur_save"]').click();
        cy.contains('Veuillez importer un fichier valide (pdf ou image).', { timeout: 10000 }).should('be.visible');
        cy.contains("L'ajout a été effectuée avec succès", { timeout: 10000 }).should('be.not.exist');

    });
    it('Créer un financeur avec invalides taille de fichier', () => {
        cy.fixture('financeur').then((financeur) => {
            const invalidTaillefichier = financeur.invalidTaillefichier;

            cy.createFinanceur(
                invalidTaillefichier.libelle,
                financeurType,
                invalidTaillefichier.fichier,
                null,
            );
        });
        cy.wait(1000)
        cy.get('[id="financeur_save"]').click();
        cy.contains("L'ajout a été effectuée avec succès", { timeout: 10000 }).should('be.not.exist');
    });
    it('Créer un financeur sans fichier', () => {
        cy.fixture('financeur').then((financeur) => {
            const financeurvaliddata = financeur.validdata;

            cy.createFinanceur(
                financeurvaliddata.libelle,
                financeurType,
                null,
                financeurvaliddata.commentaire,
            );
        });

        cy.get('[id="financeur_save"]').click();
        cy.url().should('include', '/crm/financeur', 'vérifier l\'url : l\'utilisateur rediriger vers l\'interface de liste des Gestion des financeurs ');
    });
    it('Créer un financeur avec des données vides', () => {
        cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        cy.get('a[href*="/crm/financeur/ajouter"]').first().click({force: true });
        cy.get('[id="financeur_save"]').click();
        cy.contains('Entrez le libellé.', { timeout: 10000 }).should('be.visible');
        cy.contains("L'ajout a été effectuée avec succès", { timeout: 10000 }).should('be.not.exist');
        cy.url().should('include', '/crm/financeur/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de financeur');

    });


});
