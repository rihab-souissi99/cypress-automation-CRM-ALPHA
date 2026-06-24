export function FiltreAsAdmin() {
    describe('Filtre', () => {
        // beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        // });

        it('Filtrer la liste des clients par statut et responsables', () => {
            cy.filterClientAsAdmin('Nouveau/Prospect');
            cy.filterClientAsAdmin('Actif', 'random');
            cy.filterClientAsAdmin('Actif');
            cy.filterClientAsAdmin('Inactif','random');
            cy.filterClientAsAdmin('Inactif');
        });
    });
}

export function FiltreAsMandataire() {
    describe('Filtre', () => {
        // beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        // });

        it('Filtrer la liste des clients par statut', () => {
            cy.filterClientAsMandataire('Nouveau/Prospect');
            cy.filterClientAsMandataire('Actif');
            cy.filterClientAsMandataire('Inactif');
        });
    });
}

export function dataTable() {
    // 22-6-later describe('Recherche', () => {
    //     it('recherche dans la liste utilisateur avec des données valides', () => {
    //         // cy.fixture('user').then((user) => {
    //         // const validUser = user.validdata;
    //         // cy.login(validUser.email, validUser.password);

    //        cy.get('a[href*="/crm/clients"]').first().click({force: true });
    //         cy.fixture('dataTable').then((dataTable) => {
    //             const searchvaliddata = dataTable.searchdataClient;
    //             cy.searchFromList(searchvaliddata);
    //         });
    //     });
    // });

    describe('Pagination', () => {
        it('Tester la pagination de la liste des utilisateurs', () => {
            // cy.fixture('user').then((user) => {
            //     const validUser = user.validdata;
            //     cy.login(validUser.email, validUser.password);
            // });
           cy.get('a[href*="/crm/clients"]').first().click({force: true });
            cy.paginationClient();

        });
    });

    describe('Tri', () => {
        it('Tester le tri de la liste des utilisateurs', () => {
            // cy.fixture('user').then((user) => {
            //     const validUser = user.validdata;
            //     cy.login(validUser.email, validUser.password);
            // });
            cy.get('a[href*="/crm/clients"]').first().click({force: true });

            cy.fixture('dataTable').then((dataTable) => {
                const colonename = dataTable.trie.colonename;
                cy.trieListClient(colonename);
            });
        });
    });
}
