
import { testDataTableContactFinanceurAsAdmin } from '../../e2e/GestionContacts/dataTable.cy.js';
// let adminEmail;

describe('Admin : Gestion contact financeurs', () => {
  // beforeEach(() => {
  //   cy.readFile('cypress/fixtures/emails.json').then((emails) => {
  //     adminEmail = emails.adminEmail;
  //     cy.login(adminEmail, 'Admin123@');
  //   });
  // });

  require('./creationContactsFinanceur.cy.js');
  require('./modificationContactsFinanceur.cy.js');
  // require('./suppressionContactsFinanceur.cy.js');
  testDataTableContactFinanceurAsAdmin();
  require('./detailsContactFinanceur.cy.js');
});
