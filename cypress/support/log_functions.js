Cypress.Commands.add('searchFromListLog', (searchvaliddata) => {
    const fields = [
        'utilisateur',
        'fonction',
        'objet',
        'typeObjet',
        'message'
    ];

    fields.forEach((field) => {
        cy.get('input[type="search"]').clear().type(searchvaliddata[field]);
        cy.wait(1000);
        cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
            const rows = $tbody.find('tr');

            if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
                        cy.wait(1000);

                cy.log(`pas d'action est enregsitrer`);
            } else {
                        cy.wait(1000);

                cy.contains(searchvaliddata[field]).should('be.visible');
            }
        });

    });

});
Cypress.Commands.add('paginationLog', () => {

    const nbritems = ["50", "100"];

    nbritems.forEach((item) => {
        cy.get('select[id=dt-length-0]').select(item);
        cy.get('#datatable_log tbody tr').then((rows) => {
            const rowCount = rows.length;
            cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
        });
    });
});
Cypress.Commands.add('trieListLog', (colonename) => {
    cy.get('table thead th').contains(colonename).click({ force: true });
    cy.log('Le tri a été effectué ');

});