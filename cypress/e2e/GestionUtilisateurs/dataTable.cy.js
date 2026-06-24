describe('Filtre', () => {
    it('Filtrer la liste des utilisateurs par statut et rôles', () => {
        // cy.fixture('user').then((user) => {
        //     const validUser = user.validdata;
        //     cy.login(validUser.email, validUser.password);
        // });
        cy.filterUsers('Actif');
        cy.filterUsers('Actif', 'Administrateur');
        cy.filterUsers('Actif', 'Mandataire');
        cy.filterUsers('Inactif');
        cy.filterUsers('Inactif', 'Administrateur');
        cy.filterUsers('Inactif', 'Mandataire');
    });
});
describe('Recherche', () => {
    it('Recherche dans la liste des utilisateurs avec des données valides', () => {
        cy.visit('/crm/utilisateurs');
        cy.fixture('dataTable').then((dataTable) => {
            const searchvaliddata = dataTable.validdata;
            cy.searchFromListUsers(searchvaliddata);
        });
    });
});
describe('Pagination', () => {
    it('Tester la pagination de la liste des utilisateurs', () => {
        cy.visit('/crm/utilisateurs');
        cy.pagination();
    });
});
describe('Tri', () => {
    it('Tester le tri de la liste des utilisateurs', () => {
         cy.visit('/crm/utilisateurs');
        cy.fixture('dataTable').then((dataTable) => {
            const colonename = dataTable.trie.colonename;
            cy.trieList(colonename);
        });
    });
});
