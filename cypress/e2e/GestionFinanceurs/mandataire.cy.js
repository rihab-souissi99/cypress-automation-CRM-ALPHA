import { testshowfinanceurAsMandataire } from '../../e2e/GestionFinanceurs/detailsFinanceurs.cy.js';

let mandataireEmail;

describe('Mandataire : Gestion des financeurs', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      mandataireEmail = emails.mandataireEmail;
      cy.login(mandataireEmail, 'Admin123@');
    });
  });
describe('Mandataire :Gestion financeurs', () => {
  testshowfinanceurAsMandataire();
  // require('./AccessUrlMandataire.cy.js'); 22-6-later
  });
  require('../../e2e/GestionContacts/mandataire.cy.js');

});
