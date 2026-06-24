
let adminEmail;
describe('Admin : Gestion des profils', () => {
    beforeEach(() => {
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            adminEmail = emails.adminEmail;
            cy.login(adminEmail, 'Admin123@');
        });
    });

    require('./modificationProfilAdmin.cy.js');
    //22-6-later require('./modificationPassword.cy.js');
    

});
