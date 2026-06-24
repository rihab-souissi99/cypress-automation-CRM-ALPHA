
let adminEmail;
describe('Admin : Gestion partenaires', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });
  require('../../e2e/GestionFonctionPartenaires/admin.cy.js');
  describe('Admin : Gestion partenaires', () => {
  require('./creationPartenaire.cy.js');
  require('./modificationPartenaire.cy.js');
  require('./suppressionPartenaire.cy.js');
  require('./dataTable.cy.js');
});
});
