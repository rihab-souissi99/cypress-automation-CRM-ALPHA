import { generateRandomName } from '../../support/generateEmail';

describe('Modifier un type financeur', () => {
    let RandomtypeFinanceur = '';
    let RandomtypeFinanceur2 = '';
    it('Modifier un type financeur avec des données valides', () => {
        cy.fixture('financeur').then((financeur) => {
            const edittypeFinanceurValid = financeur.edittypeFinanceurValid;
            RandomtypeFinanceur = generateRandomName('FinanceurType');
            RandomtypeFinanceur2 = generateRandomName('FinanceurType');
            cy.createTypeFinanceur(
                RandomtypeFinanceur,
                null,
            );

            cy.get('[id="type_financeur_save"]').click();
            cy.contains(RandomtypeFinanceur).should('exist');
            cy.contains('tr', RandomtypeFinanceur).within(() => {
                   cy.get('a[href*="/crm/type-financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
            });
            cy.get('#type_financeur_label').clear().type(RandomtypeFinanceur2);
            cy.get('#type_financeur_status').select(edittypeFinanceurValid.statut);
        });
        cy.get('[id="type_financeur_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
        cy.url().should('include', '/crm/type-financeur', 'Vérifier l\'URL : redirection vers la liste des types financeurs');
    });
    // it('Modifier un type financeur avec un type exist déjà', () => {
    //     cy.editTypeFinanceur(
    //         RandomtypeFinanceur,
    //         RandomtypeFinanceur2,
    //         null,
    //     );

    //     cy.get('[id="type_financeur_save"]').click();
    //     cy.contains('Ce libellé existe déjà.').should('be.visible');
    //     cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    // });
    // it('Modifier le statut du type financeur ', () => {
    //     cy.fixture('financeur').then((financeur) => {
    //         const inactivetypeFinanceur = financeur.inactivetypeFinanceur;

    //         cy.editTypeFinanceur(
    //             RandomtypeFinanceur,
    //             null,
    //             inactivetypeFinanceur.statut,
    //         );
    //     });
    //     cy.get('[id="type_financeur_save"]').click();
    //     cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
    // });
    // it('Modifier un type financeur avec des données vides', () => {
    //     cy.fixture('financeur').then((financeur) => {
    //         const emptytypeFinanceur = financeur.emptytypeFinanceur;

    //         cy.editTypeFinanceur(
    //             RandomtypeFinanceur,
    //             emptytypeFinanceur.libelle,
    //             null,

    //         );
    //     });
    //     cy.get('[id="type_financeur_save"]').click();
    //     cy.contains('Entrez le libellé.').should('be.visible');
    //     cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    // });
    it('Vérifier l\'affichage Activer et désactiver d\'un type financeur dans la liste déroulante du financeur ', () => {
        cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        cy.get('a[href*="/crm/financeur/ajouter"]').first().click({force: true });
        cy.get('#financeur_typeFinanceur').select(RandomtypeFinanceur2);
        cy.log('le type et activer')
        cy.wait(500);

        cy.get('a[href*="/crm/type-financeur"]').first().click({force: true });
        cy.contains(RandomtypeFinanceur2).should('exist');
        cy.contains('tr', RandomtypeFinanceur2).within(() => {
            cy.get('[data-type="type_financeur"]').click();
            cy.log('Ce type de financeur est activé, on va le désactiver');
        });
        cy.contains('La mise à jour a été effectuée avec succès').should('be.visible');

        cy.wait(500);
        cy.get('a[href*="/crm/financeur"]').first().click({force: true });
       cy.get('a[href*="/crm/financeur/ajouter"]').first().click({force: true });
        cy.get('#financeur_typeFinanceur').find('option').contains(RandomtypeFinanceur2).should('not.exist');
        cy.log('Ce type de financeur est désactiver');
        cy.wait(500);

        cy.contains('Configuration').click();
      cy.get('a[href*="/crm/type-financeur"]').first().click({force: true });
        cy.contains(RandomtypeFinanceur2).should('exist');
        cy.contains('tr', RandomtypeFinanceur2).within(() => {
            cy.get('[data-type="type_financeur"]').click();
            cy.log('Ce type de financeur est désactiver, on va le active');
        });
        cy.contains('La mise à jour a été effectuée avec succès').should('be.visible');
    });
});
