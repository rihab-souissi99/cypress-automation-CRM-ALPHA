
// let adminEmail;
describe('Admin : Gestion fonction partenaires ', () => {
  // beforeEach(() => {
  //   cy.readFile('cypress/fixtures/emails.json').then((emails) => {
  //     adminEmail = emails.adminEmail;
  //     cy.login(adminEmail, 'Admin123@');
  //   });
  // });

  require('./creationFonction.cy.js');
  require('./modificationFonction.cy.js'); 
});
