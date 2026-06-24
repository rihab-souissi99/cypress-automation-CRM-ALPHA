describe('Filtre', () => {

    it('Filtrer la liste des partenaires', () => {
        cy.filterPartenaire('random', null);
        cy.filterPartenaire(null, 'random');
        cy.filterPartenaire('random', 'random');
    });
    //24-6-later it('recherche dans la liste partenaires avec des données valides', () => {
    //      cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    //     cy.fixture('dataTable').then((dataTable) => {
    //         const searchdataPartenaire = dataTable.searchdataPartenaire;
    //         cy.searchPartenaire(searchdataPartenaire);
    //     });
    // });
    it('Tester la pagination de la liste des partenaires', () => {
        cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
        cy.paginationPartenaire();
    });
    it('Tester le tri de la liste des partenaires', () => {
         cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });

        cy.fixture('dataTable').then((dataTable) => {
            const columns = dataTable.triePartenaire.columns;
            columns.forEach((col) => {
                cy.trieListPartenaire(col.name, col.order);
            });
        });
    });
});



