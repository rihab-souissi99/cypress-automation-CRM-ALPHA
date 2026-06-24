
let adminEmail;

describe('Admin : Gestion des dossiers projets', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });

  require('./gestionDocuments.cy.js');

});
