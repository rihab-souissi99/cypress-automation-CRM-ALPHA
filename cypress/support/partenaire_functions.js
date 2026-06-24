Cypress.Commands.add('createFonctionsPartenaire', (
    libelle,
    statut,
) => {
    cy.get('a[href*="/crm/fonction-partenaire"]').first().click({ force: true });
    cy.get('a[href*="/crm/fonction-partenaire/ajouter"]').first().click({ force: true });
    if (libelle) cy.get('#fonction_partenaire_label').type(libelle);
    if (statut) cy.get('#fonction_partenaire_status').select(statut);

});
Cypress.Commands.add('editFonctionsPartenaire', (
    libellesearch,
    libelle,
    statut,

) => {
    if (libelle) cy.get('#fonction_partenaire_label').clear().type(libelle);
    if (statut) cy.get('#fonction_partenaire_status').select(statut);
});
Cypress.Commands.add('createPartenaireWithAgentFinanceur', (
    prenom,
    nom,
    email,
    statut,
    telephone,
    fonction,
    financeur

) => {
    cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    cy.get('a[href*="/crm/partenaires/ajouter"]').first().click({ force: true });
    if (prenom) cy.get('#partenaire_firstName').type(prenom);
    if (nom) cy.get('#partenaire_lastName').type(nom);
    if (email) cy.get('#partenaire_email').type(email);
    if (statut) cy.get('#partenaire_status').select(statut);
    if (telephone) cy.get('#partenaire_telephone').type(telephone);
    if (fonction) cy.get('#partenaire_fonction').select(fonction);
    cy.get('#partenaire_financeur').should('be.visible');
    if (financeur) {
        cy.get('#partenaire_financeur option').contains(financeur).first().then(option => {
            cy.get('#partenaire_financeur').select(option.val());
        });
    }

});
Cypress.Commands.add('createPartenaire', (
    prenom,
    nom,
    email,
    statut,
    telephone,
    fonction,

) => {
    cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    cy.get('a[href*="/crm/partenaires/ajouter"]').first().click({ force: true });
    if (prenom) cy.get('#partenaire_firstName').type(prenom);
    if (nom) cy.get('#partenaire_lastName').type(nom);
    if (email) cy.get('#partenaire_email').type(email);
    if (statut) cy.get('#partenaire_status').select(statut);
    if (telephone) cy.get('#partenaire_telephone').type(telephone);
    if (fonction) cy.get('#partenaire_fonction').select(fonction);

});
Cypress.Commands.add('EditPartenaireWithAgentFinanceur', (
    emailsearch,
    prenom,
    nom,
    email,
    telephone,
    fonction,
    financeur

) => {
    cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/partenaires/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });
    if (prenom) cy.get('#partenaire_firstName').clear().type(prenom);
    if (nom) cy.get('#partenaire_lastName').clear().type(nom);
    if (email) cy.get('#partenaire_email').clear().type(email);
    if (telephone) cy.get('#partenaire_telephone').clear().type(telephone);
    if (fonction) cy.get('#partenaire_fonction').select(fonction);
    cy.get('#partenaire_financeur').should('be.visible');
    if (financeur) {
        cy.get('#partenaire_financeur option').contains(financeur).first().then(option => {
            cy.get('#partenaire_financeur').select(option.val());
        });
    }

});
Cypress.Commands.add('EditPartenaire', (
    emailsearch,
    prenom,
    nom,
    email,
    statut,
    telephone,
    fonction,

) => {
    cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/partenaires/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });

    if (prenom) cy.get('#partenaire_firstName').clear().type(prenom);
    if (nom) cy.get('#partenaire_lastName').clear().type(nom);
    if (email) cy.get('#partenaire_email').clear().type(email);
    if (statut) cy.get('#partenaire_status').select(statut);
    if (telephone) cy.get('#partenaire_telephone').clear().type(telephone);
    if (fonction) {
        cy.get('#partenaire_fonction option').contains(fonction).first().then(option => {
            cy.get('#partenaire_fonction').select(option.val());
        });
    }
});
Cypress.Commands.add('DeletedPartenaire', (emailsearch) => {
     cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);

    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`Partenaire avec ce libellé non trouvé`);
        } else {
            cy.wrap(rows.first()).within(() => {
                cy.get('[title="Supprimer"]').click({ force: true });
            });
            cy.contains('Confirmer').click();
        }
        cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
        cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
            const newRows = $newTbody.find('tr');

            if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
                cy.log(`le partenaire avec email ${emailsearch} a été supprimé avec succès`);
            } else {
                cy.log(`le partenaire avec email ${emailsearch} n'a pas été supprimé`);
            }
        });
    });

});
Cypress.Commands.add('filterPartenaire', (fonctions, typeFinanceur) => {
    cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
    if (typeFinanceur === 'random') {
        cy.get('#financeur').find('option').then(options => {
            const validOptions = [...options].filter(o => o.value);
            const random = validOptions[Math.floor(Math.random() * validOptions.length)].value;
            cy.get('#financeur').select(random);
        });
    } else if (typeFinanceur) {
        cy.get('#financeur').select(typeFinanceur);
    }

    if (fonctions === 'random') {
        cy.get('#fonction').find('option').then(options => {
            const validOptions = [...options].filter(o => o.value);
            const random = validOptions[Math.floor(Math.random() * validOptions.length)].value;
            cy.get('#fonction').select(random);
        });
    } else if (fonctions) {
        cy.get('#fonction').select(fonctions);
    }
    cy.get('#filter').click();
    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune donnée disponible dans le tableau")) {
            cy.log(`Aucun partenaire relative au filtre est trouvée`);
        } else {
            cy.log(`exist des partenaire relative au filtre séléctionnée`);
        }
    });
    cy.contains('Réinitialiser').click();
});
Cypress.Commands.add('searchPartenaire', (searchvaliddata) => {
    const fields = [
        'email',
        'fonction',
        'financeur',

    ];

    fields.forEach((field) => {
        if (searchvaliddata[field]) {
            cy.get('input[type="search"]').clear().type(searchvaliddata[field]);
            cy.wait(500);
            cy.get('table tbody', { timeout: 1000 }).then(($tbody) => {
                const $rows = $tbody.find('tr');
                if ($rows.length === 0 || $rows.text().includes('Aucune entrée correspondante trouvée')) {
                    cy.log(`Aucun partenaire relatif à la recherche est trouvé`);
                } else {
                    cy.contains(searchvaliddata[field]).should('exist');
                    cy.log(`Des partenaires relatifs à la recherche sélectionnée existent`);
                }
            });
        }
    });

});
Cypress.Commands.add('paginationPartenaire', () => {

    const nbritems = ["25", "10"];

    nbritems.forEach((item) => {
        cy.get('select[id=dt-length-0]').select(item);
        cy.get('#datatable_partenaires_wrapper tbody tr').then((rows) => {
            const rowCount = rows.length;
            cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
        });
    });
});
Cypress.Commands.add('trieListPartenaire', (columnName, order) => {
    cy.get('table thead th').contains(columnName).then(($th) => {
        cy.wrap($th).click({ force: true }); // ( tri asc)

        if (order === 'desc') {
            cy.wrap($th).click({ force: true });
        }

        cy.log(`Tri effectué sur la colonne "${columnName}" en ordre "${order}"`);
    });
});