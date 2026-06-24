describe('Filtre ', () => {

    it('Filtrer la liste des apporetrus par type', () => {
        cy.filterApporteur('random');
        cy.filterApporteur('random');
    });
});
