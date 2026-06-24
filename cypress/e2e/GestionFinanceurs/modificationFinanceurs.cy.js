describe('Modifier un financeur', () => {
    let financeurvaliddata = '';
    let financeurType = '';
    it('Modifier un financeur avec des données valides', () => {
        cy.fixture('financeur').then((financeur) => {
            financeurvaliddata = financeur.validdata;
            const editvalidfinanceur = financeur.editvalidfinanceur;
            cy.wait(10000);
            cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
                financeurType = data.financeurType;
                cy.createFinanceur(
                    financeurvaliddata.libelle,
                    financeurType,
                    financeurvaliddata.fichier,
                    financeurvaliddata.commentaire,
                );

                cy.get('[id="financeur_save"]').click();

                cy.editFinanceur(
                    financeurvaliddata.libelle,
                    editvalidfinanceur.libelle,
                    financeurType,
                    editvalidfinanceur.fichier,
                    editvalidfinanceur.commentaire,
                );
            });
        });
        cy.wait(500);

        cy.get('#financeur_save').click();
        cy.wait(500);
        cy.url().should('include', '/crm/financeur', 'Vérifier l\'URL : redirection vers la liste des financeurs');
    });
    it('Modifier un financeur avec invalides type de fichier', () => {
        cy.fixture('financeur').then((financeur) => {
            const invalidTypeFichier = financeur.invalidTypeFichier;

            cy.editFinanceur(
                financeurvaliddata.libelle,
                null,
                null,
                invalidTypeFichier.fichier,
                null,
            );
        });

        cy.get('[id="financeur_save"]').click();
        cy.contains('Veuillez importer un fichier valide (pdf ou image).').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    });
    it('Modifier un financeur avec invalides taille de fichier', () => {
        cy.fixture('financeur').then((financeur) => {
            const invalidTaillefichier = financeur.invalidTaillefichier;

            cy.editFinanceur(
                financeurvaliddata.libelle,
                null,
                null,
                invalidTaillefichier.fichier,
                null,
            );
        });
        cy.get('[id="financeur_save"]').click({ force: true });
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');

    });
    it('Modifier un financeur avec des données vides', () => {
        cy.fixture('financeur').then((financeur) => {
            const financeurempty = financeur.empty;

            cy.editFinanceur(
                financeurvaliddata.libelle,
                financeurempty.libelle,
                null,
                null,
                financeurempty.commentaire,
            );
        });
        cy.get('body').then(($body) => {
            if ($body.find(':contains("Supprimer ?")').length > 0) {
                const $el = $body.find(':contains("Supprimer ?")').filter(':visible');
                if ($el.length > 0) {
                    cy.get('label[for=delete-checkbox]').click();
                } else {
                    cy.log('Le texte "Supprimer ?" est présent mais non visible.');
                }
            } else {
                cy.log('Pas de fichier à supprimer.');
            }
        });
        cy.wait(1000);
        cy.get('[id="financeur_save"]').click({ force: true });
        cy.contains('Entrez le libellé.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    });
    // 22-6-later it('Modifier un financeur avec supprimer seulement le fichier', () => {
    //     cy.get('a[href*="/crm/financeur"]').first().click({ force: true });
    //     cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
    //     cy.get('table tbody tr').first().within(() => {
    //         cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    //     });
    //     cy.get('body').then(($body) => {
    //         if ($body.find(':contains("Supprimer ?")').length > 0) {
    //             const $el = $body.find(':contains("Supprimer ?")').filter(':visible');
    //             if ($el.length > 0) {
    //                 cy.get('label[for=delete-checkbox]').click();
    //             } else {
    //                 cy.log('Le texte "Supprimer ?" est présent mais non visible.');
    //             }
    //         } else {
    //             cy.log('Pas de fichier à supprimer.');
    //         }
    //     });
    //     cy.wait(1000);
    //    cy.get('[id="financeur_save"]').click({ force: true });
    // });
});
