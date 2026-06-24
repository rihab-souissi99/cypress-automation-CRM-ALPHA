
let adminEmail;

describe('Admin : Gestion apporteur d\'affaires', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });

  require('./creationApporteur.cy.js');
  require('./modificationApporteur.cy.js');
  require('./detailsApporteur.cy.js');
  require('./suppressionApporteur.cy.js');
  require('./Filtre.cy.js');
  require('./creationApporteurForMandataire.cy.js');

});
