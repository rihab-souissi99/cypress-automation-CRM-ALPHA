
import { testDataTableContactFinanceurAsMandataire } from '../../e2e/GestionContacts/dataTable.cy.js';
// let mandataireEmail; 

describe('Mandataire : Gestion contact financeurs ', () => {
  // beforeEach(() => {
  //   cy.readFile('cypress/fixtures/emails.json').then((emails) => {
  //     mandataireEmail = emails.mandataireEmail;
  //     cy.login(mandataireEmail, 'Admin123@');
  //   });
  // });
  testDataTableContactFinanceurAsMandataire();
});
