
let adminEmail;

describe('Admin : Gestion des dossiers des profils', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      cy.login(adminEmail, 'Admin123@');
    });
  });

  require('./creationDossier.cy.js');
  require('./modificationDossier.cy.js');
  require('./suppressionDossier.cy.js');
  require('./uploadFile.cy.js');
  require('./gestionFichiers.cy.js');
  require('./creationDossierMandataire.cy.js');

});
