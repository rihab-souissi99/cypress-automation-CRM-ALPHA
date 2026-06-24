import { generateRandomName } from '../../support/generateEmail';
describe('Test création type financeur', () => {
    let RandomtypeFinanceur ='';
    it('Créer un type financeur avec des données valides', () => {
        cy.fixture('financeur').then((financeur) => {
            const typefinanceurvaliddata = financeur.typeFinanceurValid;
             RandomtypeFinanceur = generateRandomName('FinanceurType');
             cy.wait(10000);
             cy.writeFile('cypress/fixtures/temporaire.json', {
                financeurType: RandomtypeFinanceur
            });
            cy.createTypeFinanceur(
                RandomtypeFinanceur,
                typefinanceurvaliddata.statut,
            );
        });

        cy.get('[id="type_financeur_save"]').click();
        cy.contains("L'ajout a été effectué avec succès").should('be.visible');
    });
    it('Créer un type financeur avec des données invalides ', () => {
        cy.fixture('financeur').then((financeur) => {
            const invalidTypeFinanceur = financeur.typeFinanceurInvalid;

            cy.createTypeFinanceur(
                invalidTypeFinanceur.libelle,
                null,
            );
        });

        cy.get('[id="type_financeur_save"]').click();
        cy.contains('Entrez le libellé.').should('be.visible');
        cy.contains("L'ajout a été effectuée avec succès").should('be.not.exist');

    });
    it('Créer un type financeur existe déjà', () => {
        cy.fixture('financeur').then((financeur) => {
            const typefinanceurexist = financeur.typeFinanceurValid;

            cy.createTypeFinanceur(
                RandomtypeFinanceur,
                
                typefinanceurexist.statut,
            );
        });
        cy.get('[id="type_financeur_save"]').click();
        cy.contains("L'ajout a été effectuée avec succès").should('be.not.exist');
    });
    it('Créer un type financeur avec des données vides', () => {
        cy.get('a[href*="/crm/type-financeur"]').first().click({force: true });
        cy.get('a[href*="/crm/type-financeur/ajouter"]').first().click({force: true });
        cy.get('[id="type_financeur_save"]').click();
        cy.contains('Entrez le libellé.').should('be.visible');
        cy.contains("L'ajout a été effectuée avec succès").should('be.not.exist');

    });

});
