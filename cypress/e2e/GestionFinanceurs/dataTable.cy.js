export function testFinanceurDataTable() {
describe('Filtre', () => {

    it('Filtrer la liste des financeurs par type', () => {
        cy.filterFinanceur('random');
        cy.filterFinanceur('random');
    });
});

describe('Recherche', () => {
    it('recherche dans la liste financeurs avec des données valides', () => {
        cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        cy.fixture('dataTable').then((dataTable) => {
            const searchvaliddata = dataTable.searchdataFinanceur;
            cy.searchFinanceurFromList(searchvaliddata);
        });
    });
});

describe('Pagination', () => {
    it('Tester la pagination de la liste des financeurs', () => {
        cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        cy.paginationFinanceur();
    });
});

describe('Tri', () => {
    it('Tester le tri de la liste des financeurs', () => {
        cy.get('a[href*="/crm/financeur"]').first().click({force: true });

        cy.fixture('dataTable').then((dataTable) => {
            const columns = dataTable.trieFinanceur.columns;
            columns.forEach((col) => {
                cy.trieListFinanceur(col.name, col.order);
            });
        });
    });
});
}
// export function testFinanceurListingAsAdmin() {
// describe('Liste des financeurs', () => {
//     it('Vérifier la liste des financeurs ', () => {
//         cy.get('a[href*="/crm/financeur"]').first().click({force: true });
//         cy.get('[title="Voir détails"]').should('be.visible');
//         cy.get('[title="Modifier"]').should('be.visible');
//         cy.get('button.btn-transparent').should('be.visible');
//         cy.contains('Ajouter un financeur').should('be.visible');
//         cy.get('#contactListModal').click();
//         cy.wait(200);
//         cy.get('.btn-close:visible').click();

//     });
// });
// }
