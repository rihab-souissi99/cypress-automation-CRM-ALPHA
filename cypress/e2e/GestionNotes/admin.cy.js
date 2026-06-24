
let adminEmail; 

describe('Admin : Gestion des utilisateurs', () => {
  beforeEach(() => {
     cy.wait(1000);
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
    
  });
    require('./envoieNoteMandataire.cy.js');
  });
  
