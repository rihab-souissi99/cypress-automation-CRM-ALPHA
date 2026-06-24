describe('Tests changement de mot de passe', () => {
  it('Test Erreur : les mots de passe ne correspondent pas', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalid;
      cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click();
      cy.wait(200)
      cy.contains('Le mot de passe actuel est incorrect.').should('be.visible');
      cy.contains('Les mots de passe doivent correspondre.').should('be.visible');

    });
  });
it('Test Erreur : mot de passe trop court', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidcourt;
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click({ force: true });
      cy.wait(200)
      cy.contains('Le mot de passe doit contenir au moins une lettre majuscule.').should('be.visible');
      cy.contains('Le mot de passe doit contenir au moins une lettre minuscule.').should('be.visible');
      cy.contains('Le mot de passe doit contenir au moins un caractère spécial.').should('be.visible');
      cy.contains('Le mot de passe doit contenir au moins 8 caractères.').should('be.visible');
    });
  });
 it('Test Erreur : mot de passe sans chiffre', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidpasswordchiffre;
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click({ force: true });
      cy.wait(200)
      cy.contains('Le mot de passe doit contenir au moins un chiffre.').should('be.visible');
      cy.contains('Le mot de passe doit contenir au moins 8 caractères.').should('be.visible');
    });
  });
it('Test Erreur : mot de passe sans majuscule', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidpasswordmajuscule;
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click({ force: true });
      cy.wait(200)
      cy.contains('Le mot de passe doit contenir au moins une lettre majuscule.').should('be.visible');
    });
  });
  it('Test Erreur : mot de passe sans caractère spécial', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidpasswordspeciaux;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click({ force: true });
      cy.wait(200)
      cy.contains('Le mot de passe doit contenir au moins un caractère spécial.').should('be.visible');
    });
  });
  it('Test Erreur : champ actuel mot de passe invalide', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidActuel;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
    });
    cy.get('button[form=change-password-form]').click({ force: true });
    cy.wait(200)
    cy.contains('Le mot de passe actuel est incorrect.').should('be.visible');
  });
  it('Test Erreur : champ new mot de passe invalide', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidnew;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click({ force: true });
      cy.wait(200)
      cy.contains('Le mot de passe actuel est incorrect.').should('be.visible');
      cy.contains('Les mots de passe doivent correspondre.').should('be.visible');
    });
  });

  it('Test Erreur : champ confirm mot de passe invalide', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.invalidConfirm;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
      cy.get('button[form=change-password-form]').click({ force: true });
      cy.wait(200)
      cy.contains('Le mot de passe actuel est incorrect.').should('be.visible');
      cy.contains('Les mots de passe doivent correspondre.').should('be.visible');
    });
  });

  it('Test Erreur : champ actuel mot de passe vide', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.emptypasswords;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
    });
  });
  it('Test Erreur : champ du nouveau mot de passe vide', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.emptynewpassword;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
    });
  });
  it('Test Erreur : champ de confirmation du mot de passe vide', () => {
    cy.fixture('password').then((password) => {
      const invalidepassword = password.emptyconfirmpassword;
       cy.wait(1000)
      cy.EditPassword(invalidepassword.actuel, invalidepassword.new, invalidepassword.confirm);
    });
  });


  it('Test Erreur : tous les champs de mot de passe sont vides', () => {
    cy.wait(500);
    cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.get('#changePasswordModalButton').click();
    cy.get('button[form=change-password-form]').should('have.attr', 'disabled');
  });
});
