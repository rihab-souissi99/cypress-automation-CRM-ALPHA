import { generateRandomName } from '../../support/generateEmail';

describe('Test Modifier nom des dossiers', () => {
  let originalName = '';
  let renamedName = '';

  it('Renommer un dossier avec un nom valide', () => {
    originalName = generateRandomName('Dossier');
    renamedName = generateRandomName('Dossier_Modifié');
cy.wait(500);
     cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.createDossier(originalName);
    cy.contains('Ajouter').click();

    cy.editDossier(originalName, renamedName);
    cy.contains('Enregistrer').click();
    cy.contains('Le dossier a été renommé avec succès.').should('be.visible');
  });

  it('Renommer un dossier avec un nom déjà existant', () => {
    const otherFolder = generateRandomName('Dossier');
    cy.wait(500);
 cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.createDossier(otherFolder);
    cy.contains('Ajouter').click();

    cy.editDossier(otherFolder, renamedName);
    cy.contains('Ce nom est déjà utilisé.').should('be.visible');
  });

  it('Renommer un dossier avec un nom vide', () => {
     cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.contains('div.border', renamedName, { timeout: 10000 }).should('exist').within(() => {
      cy.get('button[title="Modifier"]').click();

    });
    cy.wait(500)
    cy.get('#edit-folder-name').clear();
    cy.contains('Le dossier a été renommé avec succès.').should('not.exist');
  });

});

