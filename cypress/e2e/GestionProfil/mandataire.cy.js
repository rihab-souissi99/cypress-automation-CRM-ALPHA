
let mandataireEmail;

describe('Mandataire :  Gestion des profils', () => {
    beforeEach(() => {
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;
            cy.login(mandataireEmail, 'Admin123@');
        });
    });

    require('./detailsProfilMandataire.cy.js');
    // require('./modificationPassword.cy.js');

});
