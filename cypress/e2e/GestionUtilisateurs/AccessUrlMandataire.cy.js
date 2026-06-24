describe("Vérifier les droits d'accès du mandataire", () => {
  let adminId = '';
  let mandataireId = '';
  let adminEmail = '';
  let mandataireEmail = '';
  let mandataireName = '';
  let adminName = '';

  before(() => {
    cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
      mandataireName = data.mandataireName;
      adminName = data.adminName;
    });

    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      adminEmail = emails.adminEmail;
      mandataireEmail = emails.mandataireEmail;
    });
  });

  it('Test des accès refusés au mandataire', () => {
    cy.contains('Gestion Utilisateurs').click();

    cy.get('input[type=search]').clear().type(adminName);
    cy.get('table tbody tr').first().within(() => {
      cy.get('a[href*="/crm/utilisateurs/"]').invoke('attr', 'href').then((href) => {
        const match = href.match(/\/utilisateurs\/(\d+)/);
        if (match) adminId = match[1];
      });
    });

    cy.get('input[type=search]').clear().type(mandataireName);
    cy.get('table tbody tr').first().within(() => {
      cy.get('a[href*="/crm/utilisateurs/"]').invoke('attr', 'href').then((href) => {
        const match = href.match(/\/utilisateurs\/(\d+)/);
        if (match) mandataireId = match[1];
      });
    });

    cy.then(() => {
      expect(adminId, "Admin ID trouvé").to.not.be.empty;
      expect(mandataireId, "Mandataire ID trouvé").to.not.be.empty;

      cy.logout();
      cy.login(mandataireEmail, 'Admin123@');

      const urlsToTest = [
        `/crm/utilisateurs`,
        `/crm/administrateur/ajouter`,
        `/crm/mandataire/ajouter`,
        `/crm/utilisateurs/${adminId}/modifier`,
        `/crm/utilisateurs/${adminId}`,
        `/crm/utilisateurs/${mandataireId}/modifier`,
        `/crm/utilisateurs/${mandataireId}`,
      ];

      urlsToTest.forEach((url) => {
        cy.visit(url, { failOnStatusCode: false });
        cy.contains('Accès refusé ou page non trouvée').should('be.visible');
      });
    });
  });
});
