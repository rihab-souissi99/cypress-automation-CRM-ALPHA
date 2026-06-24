describe('Test de déconnexion', () => {
  it('Tester la déconnexion', () => {
    cy.fixture('user').then((user) => {
      const utilisateurValide = user.validdata;
      cy.login(utilisateurValide.email, utilisateurValide.password);
       cy.wait(1000);
      cy.logout();
      cy.url().should('include', '/connexion');
    });
  });
});
