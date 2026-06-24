
export function testshowfinanceurAsAdmin() {
    describe('Détails du financeur', () => {
         let financeurType='';
        beforeEach(() => {
            cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        });

        it('Vérifier que les informations du financeur sont affichées', () => {
            cy.fixture('financeur').then((financeur) => {
                const financeurvaliddata = financeur.validdata;
                  cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
                 financeurType = data.financeurType;
                cy.createFinanceur(
                    financeurvaliddata.libelle,
                    financeurType,
                    null,
                    financeurvaliddata.commentaire
                );
                
                cy.get('[id="financeur_save"]').click();

                cy.ShowFinanceur(financeurvaliddata.libelle,financeurvaliddata);

                cy.contains('Modifier').should('be.visible');
                cy.contains('Supprimer').should('be.visible');
            });
            });
        });
    });
}

export function testshowfinanceurAsMandataire() {
    describe('Détails du financeur en tant que mandataire', () => {
        beforeEach(() => {
            cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        });

        it('Vérifier que les informations du financeur sont affichées', () => {
            cy.fixture('financeur').then((financeur) => {
                const financeurvaliddata = financeur.validdata;
                cy.ShowFinanceur(financeurvaliddata.libelle, financeurvaliddata);

                cy.contains('Modifier').should('not.exist');
                cy.contains('Supprimer').should('not.exist');
            });
        });
    });
}
