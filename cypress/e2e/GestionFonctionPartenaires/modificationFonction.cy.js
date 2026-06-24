import { generateRandomName } from '../../support/generateEmail';

describe('Modifier une fonction partenaire', () => {
    let RandomFonctionsPartenaire = '';
    let RandomFonctionsPartenaire2 = '';
    it('Modifier une fonction avec des données valides', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const editfonctionValid = partenaire.editfonctionValid;
            RandomFonctionsPartenaire = generateRandomName('Fonction');
            RandomFonctionsPartenaire2 = generateRandomName('Fonction');
            cy.createFonctionsPartenaire(
                RandomFonctionsPartenaire,
                null,
            );

            cy.get('[id="fonction_partenaire_save"]').click();
            cy.contains(RandomFonctionsPartenaire).should('exist');
            cy.get('table tbody tr').contains(RandomFonctionsPartenaire).parents('tr').within(() => {
            cy.get('a[href*="/crm/fonction-partenaire"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
            });
            cy.get('#fonction_partenaire_label').clear().type(RandomFonctionsPartenaire2);
            cy.get('#fonction_partenaire_status').select(editfonctionValid.statut);
        });
        cy.get('[id="fonction_partenaire_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
        cy.url().should('include', '/crm/fonction-partenaire', 'Vérifier l\'URL : redirection vers la liste du fonction partenaire');
    });
    //22-6-later 
    // it('Modifier une fonction avec un type exist déjà', () => {
    //     cy.fixture('partenaire').then((partenaire) => {
    //         const editfonctionexist = partenaire.editfonctionexist;
    //         cy.get('a[href*="/crm/partenaires"]').first().click({force: true });
    //         cy.contains('tr', RandomFonctionsPartenaire2).within(() => {
    //             cy.get('a[href*="/crm/fonction-partenaire"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    //         });

    //         cy.editFonctionsPartenaire(
    //             RandomFonctionsPartenaire2,
    //             editfonctionexist.libelle,
    //             null,
    //         );

    //         cy.get('[id="fonction_partenaire_save"]').click();
    //         cy.contains('Ce libellé existe déjà.').should('be.visible');
    //         cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    //     });
    // });
    it('Modifier le statut d\'une fonction ', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const inactivefonction = partenaire.inactivefonction;
             cy.get('a[href*="/crm/fonction-partenaire"]').first().click({force: true });
            cy.contains('tr', RandomFonctionsPartenaire2).within(() => {
                cy.get('a[href*="/crm/fonction-partenaire"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
            });

            cy.editFonctionsPartenaire(
                RandomFonctionsPartenaire,
                null,
                inactivefonction.statut,
            );
        });
        cy.get('[id="fonction_partenaire_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
    });
    it('Modifier une fonction avec des données vides', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const emptyfonction = partenaire.emptyfonction;
            cy.get('a[href*="/crm/fonction-partenaire"]').first().click({force: true });
            cy.contains('tr', RandomFonctionsPartenaire2).within(() => {
                cy.get('a[href*="/crm/fonction-partenaire"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
            });
            cy.editFonctionsPartenaire(
                RandomFonctionsPartenaire,
                emptyfonction.libelle,
                null,

            );
        });
        cy.get('[id="fonction_partenaire_save"]').click();
        cy.contains('Entrez le libellé.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    });

});
