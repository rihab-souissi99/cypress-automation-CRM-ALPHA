
// function getBaseUrl() {
//     const config = Cypress.env('configFile');
//     return config === 'local'
//         ? Cypress.env('local').baseUrl
//         : config === 'dev'
//         ? Cypress.env('dev').baseUrl
//         : Cypress.env('recette').baseUrl;
// }

Cypress.Commands.add('login', (email, password, retry = 0) => {

    if (retry > 5) {
        throw new Error('Impossible de passer le reCAPTCHA après 5 tentatives');
    }

    cy.visit('/connexion', { timeout: 120000 });

    cy.get('input[type=email]').clear().type(email);
    cy.get('input[type=password]').clear().type(password);
    cy.get('button[type=submit]').click();

    cy.get('body', { timeout: 10000 }).then(($body) => {

        if ($body.text().includes('La vérification reCAPTCHA est requise.')) {

            cy.log(`reCAPTCHA détecté - tentative ${retry + 1}`);

            cy.reload();
            cy.wait(2000);

            cy.login(email, password, retry + 1);

        } else {

            cy.log('Connexion réussie');

        }

    });

});
Cypress.Commands.add('resetpassword', (email, newpassword, confirmpassword) => {
    cy.visit('/connexion');
    cy.get('a[href*="/reinitialiser-mot-de-passe"]').invoke('removeAttr', 'target').click({ force: true });
    cy.get('input[id=reset_password_request_form_email]').type(email);
    cy.contains('Envoyer l\'email de réinitialisation').click();
    cy.wait(500);
    cy.origin('https://mailer.xperwebplus.fr', { args: { newpassword, confirmpassword } },
        ({ newpassword, confirmpassword }) => {
            cy.visit('/');
            cy.contains('Demande de réinitialisation de mot de passe').last().click();

            cy.get('iframe#preview-html')
                .its('0.contentDocument.body')
                .should('not.be.empty')
                .then(cy.wrap)
                .find('a[href*="/reinitialiser-mot-de-passe/reinitialiser"]')
                .invoke('attr', 'href')
                .then((href) => {
                    cy.visit(href);
                });
        });
    cy.get('input[id="change_password_form_plainPassword_first"]').type(newpassword);
    cy.get('#change_password_form_plainPassword_second').type(confirmpassword);
    cy.contains('Réinitialiser le mot de passe').click();
});
Cypress.Commands.add('logout', () => {
    cy.get('a[href*="/deconnexion"]').first().click({ force: true });
})
Cypress.Commands.add('remembreMe', (email, password) => {
    cy.visit('/connexion');
    cy.get('input[type=email]').type(email);
    cy.get('input[type=password]').type(password);
    cy.get('input[type="checkbox"][name="_remember_me"]').check();
    cy.get('button[type=submit]').click();
})
Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})