describe('Test de connexion', () => {
  it('Tester la connexion avec des données valides', () => {
    cy.fixture('user').then((user) => {
      const utilisateurValide = user.validdata;
      cy.login(utilisateurValide.email, utilisateurValide.password);
      cy.url().should('include', '/crm');
    });
  });

  it('Tester la connexion avec un email valide uniquement', () => {
    cy.fixture('user').then((user) => {
      const emailValide = user.validemail;
      cy.login(emailValide.email, emailValide.password);
      cy.contains('Le mot de passe est incorrect.').should('be.visible');
    });
  });

  it('Tester la connexion avec un mot de passe valide uniquement', () => {
    cy.fixture('user').then((user) => {
      const motDePasseValide = user.validpassword;
      cy.login(motDePasseValide.email, motDePasseValide.password);
      cy.contains('Cette adresse email ne correspond à aucun compte.').should('be.visible');
    });
  });

  it('Tester la connexion avec un email inexistant', () => {
    cy.fixture('user').then((user) => {
      const emailInexistant = user.inexistemail;
      cy.login(emailInexistant.email, emailInexistant.password);
      cy.contains('Cette adresse email ne correspond à aucun compte.').should('be.visible');
    });
  });

  it('Tester la connexion avec un format d’email invalide', () => {
    cy.fixture('user').then((user) => {
      const formatEmailInvalide = user.invalidemailformat;
      cy.login(formatEmailInvalide.email, formatEmailInvalide.password);
      cy.contains('Cette adresse email ne correspond à aucun compte.').should('be.visible');
    });
  });

  it('Tester la connexion avec un mot de passe invalide', () => {
    cy.fixture('user').then((user) => {
      const motDePasseInvalide = user.invalidpassword;
      cy.login(motDePasseInvalide.email, motDePasseInvalide.password);
      cy.contains('Le mot de passe est incorrect.').should('be.visible');
    });
  });

  it('Tester la connexion avec des champs vides', () => {
    cy.visit('/connexion');
    cy.get('button[type=submit]').click();
    cy.get('input[type=email]').invoke('prop', 'validationMessage').and('eq', 'Veuillez renseigner ce champ.');
    cy.get('input[type=password]').invoke('prop', 'validationMessage').and('eq', 'Veuillez renseigner ce champ.');
  });
});
