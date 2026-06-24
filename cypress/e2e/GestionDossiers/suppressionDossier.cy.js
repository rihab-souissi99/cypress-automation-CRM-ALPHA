import { generateRandomName } from '../../support/generateEmail';

describe('Test suppimer un dossier', () => {

  it('Supprimer un dossier', () => {
    const originalName = generateRandomName('Dossier');
    cy.wait(500);
     cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.createDossier(originalName);
    cy.contains('Ajouter').click();

    cy.deleteDossier(originalName);
  });

});

