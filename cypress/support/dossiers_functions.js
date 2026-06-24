Cypress.Commands.add('createDossier', (
  titre

) => {
  
  cy.wait(500)
  cy.contains('Nouveau Dossier').click();
  cy.get('#folder-name')       
    .clear()
    .type(titre)
    .blur();    
  
});
Cypress.Commands.add('editDossier', (
  randomDossier,
  nouveauNom
) => {

  cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
    cy.get('button[title="Modifier"]').click();

  });
  cy.wait(500)
  cy.get('#edit-folder-name').clear().type(nouveauNom).blur()

});
Cypress.Commands.add('deleteDossier', (
  randomDossier,
) => {

  cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
    cy.get('button[title="Supprimer"]').click();
  });
  cy.wait(500)
  cy.contains('Confirmer').click();
  cy.contains('Dossier supprimé avec succès.').should('be.visible');

});

Cypress.Commands.add('uploadFiles', (randomDossier, fichiers) => {
  const files = (Array.isArray(fichiers) ? fichiers : [fichiers])
    .map((fichier) => `cypress/fixtures/${fichier}`);

  cy.contains('div.border', randomDossier, { timeout: 10000 })
    .should('exist')
    .within(() => {
      cy.get('button[title="Ajouter Fichiers"]').click({force: true});

    });
  cy.contains('Cliquez pour sélectionner vos fichiers').click();
  cy.get('input[type="file"][multiple]').should('exist').selectFile(files, { force: true });
});
Cypress.Commands.add('RenameFilesUpload', (randomDossier, fichiers, fileName) => {
  cy.contains('Nommer vos fichiers :').parent().find('input.form-control').first().clear().type(fileName);

});
Cypress.Commands.add('RenameSameNameFilesUpload', (randomDossier, fichiers, fileName) => {
  cy.contains('Nommer vos fichiers :').parent().find('input.form-control').each((input) => {
    cy.wrap(input).clear().type(fileName);
  });
});
Cypress.Commands.add('DeleteFilesUpload', () => {
  cy.contains('Nommer vos fichiers :').parent().find('button.btn-outline-danger').first().click();
});

Cypress.Commands.add('createDossierForMandataire', (
  titre

) => {
   cy.readFile('cypress/fixtures/emails.json').then((emails) => {
             const mandataireEmail = emails.mandataireEmail;
       
  cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(mandataireEmail);
    cy.get('table tbody tr').first().within(() => {
          cy.get('[title="Modifier"]').first().click({ force: true });

    });
     });
  cy.createDossier(titre);

});

Cypress.Commands.add('createFichierForMandataire', (
    randomDossier,
    fichiers

) => {
  cy.contains('Nouveau Dossier').click();
  cy.wait(500)
  cy.get('input[id=folder-name]').clear().type(randomDossier).blur();
    cy.contains('Ajouter').click();

    cy.uploadFiles(randomDossier, fichiers);
    cy.get('.modal-footer').contains('button', 'Ajouter').click();


});

