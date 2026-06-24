describe('Tests de réinitialisation de mot de passe', () => {
    it('Réinitialisation valide du mot de passe', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const validresetpassword = user.validdataresetpasswod;
            cy.resetpassword(validemailUser.email, validresetpassword.newpassword, validresetpassword.confirmpassword);
            cy.login(validemailUser.email, validresetpassword.confirmpassword);
            cy.url().should('include', '/crm', 'vérifier l\'url : l\'utilisateur accéde au dashboard');
        });
     
    });
     it('Test Erreur : les mots de passe ne correspondent pas', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const invalidresetpassword = user.invaliddataresetpasswod;
            cy.resetpassword(validemailUser.email,invalidresetpassword.newpassword, invalidresetpassword.confirmpassword);
            cy.contains('Les deux champs de mot de passe doivent correspondre.').should('be.visible');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');
        });
    });
     it('Test Erreur : mot de passe trop court', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const invalidnewpassword = user.invalidnewpassword;
            cy.resetpassword(validemailUser.email,invalidnewpassword.newpassword, invalidnewpassword.confirmpassword);
            cy.contains('Le mot de passe doit contenir au moins 8 caractères.').should('be.visible');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');
        });
    });
    it('Test Erreur : mot de passe sans majuscule', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const invalidpasswordmajuscule = user.invalidpasswordmajuscule;
            cy.resetpassword(validemailUser.email,invalidpasswordmajuscule.newpassword, invalidpasswordmajuscule.confirmpassword);
            cy.contains('Le mot de passe doit contenir au moins une lettre majuscule.').should('be.visible');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');
        });
    });
    it('Test Erreur : mot de passe sans caractère spécial', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const invalidpasswordspeciaux = user.invalidpasswordspeciaux;
            cy.resetpassword(validemailUser.email,invalidpasswordspeciaux.newpassword, invalidpasswordspeciaux.confirmpassword);
            cy.contains('Le mot de passe doit contenir au moins un caractère spécial.').should('be.visible');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');
        });
    });
    it('Test Erreur : champ de confirmation du mot de passe vide', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const emptyconfirmpassword = user.emptyconfirmpassword;
            cy.resetpassword(validemailUser.email,emptyconfirmpassword.newpassword, emptyconfirmpassword.confirmpassword);
            cy.get('input[id=change_password_form_plainPassword_second]').invoke('prop', 'validationMessage').and('eq', 'Veuillez renseigner ce champ.');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');
        });
    });
    it('Test Erreur : champ du nouveau mot de passe vide', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const emptynewpassword = user.emptynewpassword;
            cy.resetpassword(validemailUser.email,emptynewpassword.newpassword, emptynewpassword.confirmpassword);
            cy.get('input[id=change_password_form_plainPassword_first]').invoke('prop', 'validationMessage').and('eq', 'Veuillez renseigner ce champ.');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');
        });
    });
    it('Test Erreur : les deux champs de mot de passe sont vides', () => {
        cy.fixture('user').then((user) => {
            const validemailUser = user.validdata;
            const emptypasswords = user.emptypasswords;
            cy.resetpassword(validemailUser.email,emptypasswords.newpassword, emptypasswords.confirmpassword);
            cy.get('input[id=change_password_form_plainPassword_first]').invoke('prop', 'validationMessage').and('eq', 'Veuillez renseigner ce champ.');
            cy.url().should('include', '/reinitialiser-mot-de-passe/reinitialiser', 'vérifier l\'url : l\'utilisateur reste dans l\'interface de réinitialisation du mot de passe');

        });
    });
});
