
let adminEmail;
describe('Admin : Gestion type financeurs', () => {
  // beforeEach(() => {
  //   cy.readFile('cypress/fixtures/emails.json').then((emails) => {
  //     adminEmail = emails.adminEmail;
  //     cy.login(adminEmail, 'Admin123@');
  //   });
  // });

  require('./creationTypeFinanceur.cy.js');
  require('./modificationTypeFinanceur.cy.js');

});
