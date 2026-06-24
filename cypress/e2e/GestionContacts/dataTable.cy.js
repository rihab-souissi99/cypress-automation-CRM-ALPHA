export function testDataTableContactFinanceurAsAdmin() {
    it('recherche dans la liste contacts financeurs avec des données valides', () => {
        let financeurvaliddata = '';
        cy.fixture('financeur').then((financeur) => {

            financeurvaliddata = financeur.validdata;
            cy.fixture('dataTable').then((dataTable) => {
                const searchvaliddata = dataTable.searchdataContactFinanceur;
                cy.searchContactFinanceur(financeurvaliddata.libelle, searchvaliddata);
            });
        });
    });

    it('Tester la pagination de la liste des contacts financeurs', () => {
        let financeurvaliddata = '';
        cy.fixture('financeur').then((financeur) => {

            financeurvaliddata = financeur.validdata;
            cy.paginationContactFinanceur(financeurvaliddata.libelle);
        });
    });

  it('Tester le tri de la liste des contacts financeurs', () => {
    cy.fixture('financeur').then((financeur) => {
      const financeurvaliddata = financeur.validdata;

       cy.get('a[href*="/crm/financeur"]').first().click({force: true });
      cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);

      cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
      });

      cy.trieColonneContactFinanceur('Email', 'desc');
      cy.trieColonneContactFinanceur('Fonction', 'asc');
      cy.trieColonneContactFinanceur('Plafond (€)', 'desc');
    });
  });
}
export function testDataTableContactFinanceurAsMandataire() {
  
    it('Tester la pagination de la liste des contacts financeurs', () => {
        let financeurvaliddata = '';
        cy.fixture('financeur').then((financeur) => {

            financeurvaliddata = financeur.validdata;
            cy.paginationContactFinanceurAsMandataire(financeurvaliddata.libelle);
        });
    });

  it('Tester le tri de la liste des contacts financeurs', () => {
    cy.fixture('financeur').then((financeur) => {
      const financeurvaliddata = financeur.validdata;

       cy.get('a[href*="/crm/financeur"]').first().click({force: true });
      cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
      cy.get('[title="Voir détails"]').first().click({ force: true });
      cy.trieColonneContactFinanceurAsMandataire('Email', 'desc');
      cy.trieColonneContactFinanceurAsMandataire('Fonction', 'asc');
      cy.trieColonneContactFinanceurAsMandataire('Plafond (€)', 'desc');
    });
  });
}