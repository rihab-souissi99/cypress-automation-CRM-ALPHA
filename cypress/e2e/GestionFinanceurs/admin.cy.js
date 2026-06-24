import { testshowfinanceurAsAdmin } from '../../e2e/GestionFinanceurs/detailsFinanceurs.cy.js';
import { testFinanceurListingAsAdmin } from '../../e2e/GestionFinanceurs/dataTable.cy.js';
import { testFinanceurDataTable } from '../../e2e/GestionFinanceurs/dataTable.cy.js';
let adminEmail;
describe('Admin : Gestion financeurs', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });
  require('../../e2e/GestionTypeFinanceurs/admin.cy.js');
  describe('Admin : Gestion financeurs', () => {
    require('./creationFinanceurs.cy.js');
    require('./modificationFinanceurs.cy.js');
    // testshowfinanceurAsAdmin(); 22-6-later
    require('./suppressionFinanceurs.cy.js');
    testFinanceurDataTable();
    // testFinanceurListingAsAdmin(); 22-6-later
  });
  require('../../e2e/GestionContacts/admin.cy.js');


});
