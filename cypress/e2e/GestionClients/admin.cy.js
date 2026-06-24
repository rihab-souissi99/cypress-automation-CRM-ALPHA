import { testshowclientAsAdmin } from './detailsClient.cy.js';
import { FiltreAsAdmin } from '../../e2e/GestionClients/dataTable.cy.js';
import { dataTable } from '../../e2e/GestionClients/dataTable.cy.js';

let adminEmail; 

describe('Admin : Gestion des clients', () => {
  beforeEach(() => {
     cy.wait(1000);
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });
  
  require('./creationClient.cy.js');
  //22-6-later require('./attributionResponsable.cy.js');
  //22-6-later require('./modificationClient.cy.js');
  FiltreAsAdmin()
  dataTable();
  testshowclientAsAdmin();
  require('./suppressionClient.cy.js');
});
