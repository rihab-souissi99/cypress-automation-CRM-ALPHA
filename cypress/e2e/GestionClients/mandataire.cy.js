import { testshowclientAsMandataire } from '../../e2e/GestionClients/detailsClient.cy.js';
import { FiltreAsMandataire } from '../../e2e/GestionClients/dataTable.cy.js';
import { dataTable } from '../../e2e/GestionClients/dataTable.cy.js';

let mandataireEmail; 

describe('Mandataire : Gestion des clients', () => {
  beforeEach(() => {
     cy.wait(1000);
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      mandataireEmail = emails.mandataireEmail;
      cy.login(mandataireEmail, 'Admin123@');
    });
  });

  require('./creationClientAsMandataiare.cy.js');
  require('./modificationAsMandataire.cy.js');
  FiltreAsMandataire();
  dataTable();
  testshowclientAsMandataire();
});
