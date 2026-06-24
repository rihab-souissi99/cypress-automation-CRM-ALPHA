describe('DataTable Logs', () => {
    it('recherche dans la journalisations avec des données valides', () => {
        cy.contains('Journalisations').click();
        cy.wait(1000)
        cy.fixture('dataTable').then((dataTable) => {
            const searchvaliddata = dataTable.searchdataLog;
            cy.searchFromListLog(searchvaliddata);
        });
    });
    it('Tester la pagination de la liste jounalisations des actions', () => {
        cy.contains('Journalisations').click();
        cy.paginationLog();

    });
    it('Tester le tri de la liste jounalisations des actions', () => {
        cy.contains('Journalisations').click();

        cy.fixture('dataTable').then((dataTable) => {
            const columns = dataTable.trieLog.columns;
            columns.forEach((col) => {
                cy.trieListLog(col.name, col.order);
            });
        });
    });
});