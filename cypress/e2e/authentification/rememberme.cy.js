describe('Test de la fonctionnalité Se souvenir de moi', () => {
  it('Tester la connexion avec l’option Se souvenir de moi cochée', () => {
    cy.fixture('user').then((user) => {
      const utilisateurValide = user.validdata;
      cy.remembreMe(utilisateurValide.email, utilisateurValide.password);
      cy.url().should('include', '/crm');
      cy.getCookie('REMEMBERME').should('exist');
    });
  });

  it('Tester la connexion sans cocher l’option Se souvenir de moi', () => {
    cy.fixture('user').then((user) => {
      const utilisateurValide = user.validdata;
      cy.login(utilisateurValide.email, utilisateurValide.password);
      cy.url().should('include', '/crm');
      cy.getCookie('REMEMBERME').should('not.exist');
    });
  });
});
