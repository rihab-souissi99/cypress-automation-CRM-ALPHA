

describe('Suppression d\'un financeur', () => {
 let financeurType = ''; 
    it('supprimer un financeur depuis la liste des financeurs', () => {
      cy.get('a[href*="/crm/financeur"]').first().click({force: true });

        cy.fixture('financeur').then((financeur) => {
            const financeurvaliddata = financeur.deletedata;
 cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
                 financeurType = data.financeurType;
            cy.createFinanceur(
                financeurvaliddata.libelle,
                financeurType,
                financeurvaliddata.fichier,
                financeurvaliddata.commentaire,
            );


            cy.get('[id="financeur_save"]').click();
            cy.DeletedFinanceurFromList(
                financeurvaliddata.libelle,
            );
            cy.contains('La suppression a été effectuée avec succès').should('be.visible');
        });
            });
    });

    // it('supprimer un financeur depuis les détails financeur', () => {
    //    cy.get('a[href*="/crm/financeur"]').first().click({force: true });

    //     cy.fixture('financeur').then((financeur) => {
    //         const financeurvaliddata = financeur.deletedata;

    //         cy.createFinanceur(
    //             financeurvaliddata.libelle,
    //             financeurType,
    //             financeurvaliddata.fichier,
    //             financeurvaliddata.commentaire,
    //         );


    //         cy.get('[id="financeur_save"]').click();
    //         cy.DeletedFinanceurFormDetails(
    //             financeurvaliddata.libelle,
    //         );
    //     });
    // });
});