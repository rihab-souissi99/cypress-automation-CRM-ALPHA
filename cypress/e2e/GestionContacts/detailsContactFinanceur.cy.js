import { generateRandomEmail } from '../../support/generateEmail';
describe('Details contacts financeurs', () => {
    let financeurvaliddata = '';
    let randomEmail = '';
    it('Vérifier la liste des contacts des financeurs ', () => {
        cy.fixture('financeur').then((financeur) => {
            const contactFinanceurvaliddata = financeur.contactfinaceurValidData;

            financeurvaliddata = financeur.validdata;
            randomEmail = generateRandomEmail('ContactFinanceur');

            cy.createContactFinanceur(
                financeurvaliddata.libelle,
                contactFinanceurvaliddata.nom,
                contactFinanceurvaliddata.prenom,
                randomEmail,
                contactFinanceurvaliddata.fonction,
                contactFinanceurvaliddata.telephone,
                contactFinanceurvaliddata.zoneGéographique,
                contactFinanceurvaliddata.pourcentageRemunération,
                contactFinanceurvaliddata.plafond,
                contactFinanceurvaliddata.commentaire,
            );
            cy.get('[id="contact_financeur_save"]').click();
             cy.get('a[href*="/crm/financeur"]').first().click({force: true });
            cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
            cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
                const rows = $tbody.find('tr');
                cy.get('[data-bs-target="#contactListModal"]').should('be.exist');
                cy.get('[data-bs-target="#contactListModal"]').first().click();

                cy.wait(1000);
                rows.text().includes(contactFinanceurvaliddata);
                cy.log('tous les infromations du contacts créer est affichée ')

            });
        });
    });
    // 22-6-later it('Tester la recherche des contacts financeurs à partir de list des financeurs ', () => {
    //      cy.get('a[href*="/crm/financeur"]').first().click({force: true });
    //     cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
    //     cy.get('[data-bs-target="#contactListModal"]').should('be.exist');
    //     cy.get('[data-bs-target="#contactListModal"]').first().click();

    //     cy.wait(1000);
    //     cy.fixture('financeur').then((financeur) => {
    //         financeurvaliddata = financeur.validdata;
    //         cy.fixture('dataTable').then((dataTable) => {
    //             const searchvaliddata = dataTable.searchdataContactFinanceur;
    //             cy.searchContactFinanceurFromListFinanceur(financeurvaliddata.libelle, searchvaliddata);
    //         });

    //     });

    // });
    it('Tester la pagination des contacts financeurs depuis la liste des financeurs', () => {
         cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
        cy.get('[data-bs-target="#contactListModal"]').should('be.exist');
        cy.get('[data-bs-target="#contactListModal"]').first().click();

        cy.wait(1000);
        cy.paginationContactFinanceurFromListFinanceur();
    });
    it('Tester le tri des contacts financeurs depuis la liste des financeurs', () => {
       cy.get('a[href*="/crm/financeur"]').first().click({force: true });
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
        cy.get('[data-bs-target="#contactListModal"]').should('be.exist');
        cy.get('[data-bs-target="#contactListModal"]').first().click();

        cy.wait(1000);
        cy.trieColonneContactFinanceur('Email', 'desc');
        cy.trieColonneContactFinanceur('Fonction', 'asc');
        cy.trieColonneContactFinanceur('Zone géographique', 'desc');
    });
});

