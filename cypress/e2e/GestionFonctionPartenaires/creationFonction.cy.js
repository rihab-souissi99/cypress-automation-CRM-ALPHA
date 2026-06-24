import { generateRandomName } from '../../support/generateEmail';
describe('Test création des fonctions partenaires', () => {
    let RandomFonctionsPartenaire ='';
    it('Créer une fonction avec des données valides', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const fonctionvaliddata = partenaire.fonctionValid;
             RandomFonctionsPartenaire = generateRandomName('Fonction');
             cy.wait(10000)
              cy.writeFile('cypress/fixtures/temporaire.json', {
                fonctions: RandomFonctionsPartenaire
            });
            cy.createFonctionsPartenaire(
                RandomFonctionsPartenaire,
                fonctionvaliddata.statut,
            );
        });

        cy.get('[id="fonction_partenaire_save"]').click();
        cy.contains("L'ajout a été effectué avec succès").should('be.visible');
    });
    it('Créer une fonction avec des données invalides ', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const fonctionInvalid = partenaire.fonctionInvalid;

            cy.createFonctionsPartenaire(
                fonctionInvalid.libelle,
                null,
            );
        });

        cy.get('[id="fonction_partenaire_save"]').click();
        cy.contains('Entrez le libellé.').should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/fonction-partenaire/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout du fonction partenaire');

    });
    //22-6-later it('Créer une fonction existe déjà', () => {
    //         cy.createFonctionsPartenaire(
    //             RandomFonctionsPartenaire,
    //             null,
    //         );
        
    //     cy.get('[id="fonction_partenaire_save"]').click();
    //     cy.contains("L'ajout a été effectuée avec succès").should('be.not.exist');
    //     cy.url().should('include', '/crm/fonction-partenaire/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout du fonction partenaire');
    // });
    it('Créer une fonction avec des données vides', () => {

         cy.get('a[href*="/crm/fonction-partenaire"]').first().click({force: true });
        cy.get('a[href*="/crm/fonction-partenaire/ajouter"]').first().click({force: true });
        cy.get('[id="fonction_partenaire_save"]').click();
        cy.contains('Entrez le libellé.').should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/fonction-partenaire/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout du fonction partenaire');

    });

});
