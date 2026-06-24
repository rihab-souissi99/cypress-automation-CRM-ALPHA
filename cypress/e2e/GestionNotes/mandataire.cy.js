

let mandataireEmail; 

describe('Mandataire : Gestion des notes', () => {
  beforeEach(() => {
     cy.wait(1000);
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      mandataireEmail = emails.mandataireEmail;
      cy.login(mandataireEmail, 'Admin123@');
    });
  });

  require('./showNoteMandataire.cy.js');

});
