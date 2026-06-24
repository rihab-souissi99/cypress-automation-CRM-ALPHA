Cypress.Commands.add('CreateFiles', (
    randomDossier,
    fichiers

) => {
      cy.wait(500);
  cy.get('a[href*="/crm/profile"]').first().click({ force: true });
  cy.contains('Nouveau Dossier').click();
  cy.wait(500)
  cy.get('input[id=folder-name]').clear().type(randomDossier).blur();
    cy.contains('Ajouter').click();

    cy.uploadFiles(randomDossier, fichiers);
    cy.get('.modal-footer').contains('button', 'Ajouter').click();


});
Cypress.Commands.add('ShowFiles', (
    randomDossier,
) => {
    cy.wait(500)
    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Étendre"]').click({ force: true });
    });
    cy.wait(500);
    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Aperçu"]').first().click({ force: true });
    });

});
Cypress.Commands.add('DownloadFiles', (
    randomDossier,
    fichiers

) => {
    cy.wait(1000)
    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Étendre"]').click({ force: true });
    });
    cy.wait(1000);
    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Télécharger"]').first().click({ force: true });
    });

});
Cypress.Commands.add('ImprimerFiles', (
    randomDossier,
    fichiers

) => {
    cy.wait(1000)
    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Étendre"]').click();
    });
    cy.wait(1000);
    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Imprimer"]').first().click();
    });

});
Cypress.Commands.add('EditeFiles', (
    randomDossier,
    nouveauNom
) => {

    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Étendre"]').click();
        cy.contains('.d-flex.align-items-center.gap-2.small', 'testjpg')
            .parents('.d-flex.justify-content-between')
            .within(() => {
                cy.get('button[title="Modifier"]').click();
            });

    });
    cy.wait(500)
    cy.get('#edit-file-name').clear().type(nouveauNom);
});
Cypress.Commands.add('DeleteFiles', (
    randomDossier,
) => {

    cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Étendre"]').click();
        cy.contains('.d-flex.align-items-center.gap-2.small', 'testjpg')
            .parents('.d-flex.justify-content-between')
            .within(() => {
                cy.get('button[title="Supprimer"]').click();
            });

    });
    cy.contains('Confirmer').click();
});