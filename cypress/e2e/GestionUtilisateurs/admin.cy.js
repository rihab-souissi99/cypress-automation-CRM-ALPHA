import { testSendAccessMandataire } from '../../e2e/GestionUtilisateurs/sendAccesUsers.cy';
import { testShowAdminAsAdmin } from '../../e2e/GestionUtilisateurs/detailsUsers.cy.js';
// import { testShowMandataire } from '../../e2e/GestionUtilisateurs/detailsUsers.cy.js';
import { testDeletedMandataire } from '../../e2e/GestionUtilisateurs/suppressionUsers.cy.js';
import { testDeletedSuperAdmin } from '../../e2e/GestionUtilisateurs/suppressionUsers.cy.js';

let adminEmail; 

describe('Admin : Gestion des utilisateurs', () => {
  beforeEach(() => {
     cy.wait(1000);
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
    
  });
  require('./creationMandataire.cy.js');
  require('./creationMandataireSendAccess.cy.js');
  require('./modificationMandataire.cy.js');
  // require('./dataTable.cy.js');

  testSendAccessMandataire();
  // testShowMandataire();
  testShowAdminAsAdmin();

  testDeletedMandataire();
  testDeletedSuperAdmin();
});
