

let mandataireEmail;

describe('Mandataire : Gestion des dossiers', () => {
    beforeEach(() => {
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;
            cy.login(mandataireEmail, 'Admin123@');
        });
    });

    require('./creationDossierMandataire.cy.js');
    require('./gestionFichiersAsMandataire.cy.js');
});
