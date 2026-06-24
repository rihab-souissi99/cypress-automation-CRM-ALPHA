import { generateRandomName } from '../../support/generateEmail';

describe('Test création des dossiers', () => {
    let randomDossier;

    before(() => {
        randomDossier = generateRandomName('Dossier');
        cy.writeFile('cypress/fixtures/temporaire.json', { dossier: randomDossier });
    });

    it('Créer un dossier avec données valides', () => {
        cy.wait(500);        
         cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.createDossier(randomDossier );
        cy.contains('Ajouter').click();
        cy.contains('Dossier créé avec succès.').should('be.visible');
    });

    it('Créer un dossier avec un nom déjà existant', () => {
    cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.createDossier(randomDossier);
    cy.get('#folder-name').type(' '); 
    cy.contains('Ajouter').should('have.attr', 'disabled');
    cy.contains('Dossier créé avec succès.').should('not.exist');
    });


    it('Créer un dossier sans nom', () => {
       cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.contains('Nouveau Dossier').click();
        cy.contains("Ajouter").should('have.attr', 'disabled');
        cy.contains("Dossier créé avec succès.").should('not.be.exist');

    });
});

