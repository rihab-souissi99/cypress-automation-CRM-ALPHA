import { testDeletedAdmin } from '../../e2e/GestionUtilisateurs/suppressionUsers.cy.js';
import { testDeletedMandataire } from '../../e2e/GestionUtilisateurs/suppressionUsers.cy.js';
import { testDeletedSuperAdmin } from '../../e2e/GestionUtilisateurs/suppressionUsers.cy.js';
import { testSendAccessAdmin } from '../../e2e/GestionUtilisateurs/sendAccesUsers.cy.js';
import { testSendAccessMandataire } from '../../e2e/GestionUtilisateurs/sendAccesUsers.cy.js';
import { testShowAdmin } from '../../e2e/GestionUtilisateurs/detailsUsers.cy.js';
import { testShowMandataire } from '../../e2e/GestionUtilisateurs/detailsUsers.cy.js';


describe('Super : Générer des comptes ', () => {

  beforeEach(() => {
    cy.fixture('user').then((user) => {
      const { email, password } = user.validdata;
      cy.login(email, password); 
    });
  });

  require('./generateComptes.cy.js');
  // require('./createAdmin.cy.js');
  // require('./createAdminSendAccess.cy.js');
  // require('./createMandataire.cy.js');
  // require('./createMandataireSendAccess.cy.js');
  // require('./editAdmin.cy.js');
  // require('./editMandataire.cy.js');
  // require('./dataTable.cy.js');

  // testDeletedAdmin();
  // testDeletedMandataire();
  // testDeletedSuperAdmin(); 

  // testSendAccessAdmin();
  // testSendAccessMandataire();

  // testShowAdmin();
  // testShowMandataire();

  require('./AccessUrlMandataire.cy.js');

});