
let adminEmail;
describe('Admin : Gestion du journal ', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });

  require('./dataTable.cy.js');

});
