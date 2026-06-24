Cypress.Commands.add('createFinanceur', (
  libelle,
  typeFinanceur,
  fichier,
  commentaire,
) => {

  cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('a[href*="/crm/financeur/ajouter"]').first().click({force: true });

  if (libelle) cy.get('input[id=financeur_label]').type(libelle);
  if (typeFinanceur) cy.get('#financeur_typeFinanceur').select(typeFinanceur);
  if (fichier) cy.get('#financeur_file_file').attachFile(fichier);
  if (commentaire) cy.get('textarea[id=financeur_commentaire]').type(commentaire);

});
Cypress.Commands.add('editFinanceur', (
  libellesearch,
  libelle,
  typeFinanceur,
  fichier,
  commentaire,

) => {
 cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
  });
  if (libelle) cy.get('input[id=financeur_label]').clear().type(libelle);
  if (typeFinanceur) cy.get('#financeur_typeFinanceur').select(typeFinanceur);
  if (fichier) cy.get('#financeur_file_file').attachFile(fichier);
  if (commentaire) cy.get('textarea[id=financeur_commentaire]').clear().type(commentaire);
});
Cypress.Commands.add('ShowFinanceur', (
  libellesearch,
  expectedData = {}
) => {
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);

  cy.get('table tbody tr').first().within(() => {
    cy.get('[title="Voir détails"]').click({ force: true });

  });
  cy.contains('h4', 'Détails du Financeur').invoke('text').should('include', expectedData.libelle);
  cy.contains('dt', 'Libellé ').next('dd').invoke('text').should('eq', expectedData.libelle)
  cy.contains('dt', 'Commentaire ').next('dd').invoke('text').should('eq', expectedData.commentaire)
  cy.wait(500);
   cy.contains('dt', 'Liste des contacts').next('dd').then(($dd) => {
    if ($dd.find('#contactListModal').length) {
      cy.wrap($dd).find('#contactListModal').click();
      cy.get('.btn-close').click();
    } else if ($dd.text().includes('Aucun fichier')) {
      cy.log('Aucun contact pour ce financeur');
    }
  });
});
Cypress.Commands.add('DeletedFinanceurFromList', (libellesearch) => {
   cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);

  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
      cy.log(`Financeur avec ce libellé non trouvé`);
    } else {
      cy.wrap(rows.first()).within(() => {
        cy.get('button.btn-transparent').click({ force: true });
      });
      cy.contains('Confirmer').click();
    }
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
    cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
      const newRows = $newTbody.find('tr');

      if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
        cy.log(`le Financeur avec libellé ${libellesearch} a été supprimé avec succès`);
      } else {
        cy.log(`le Financeur avec libellé ${libellesearch} n'a pas été supprimé`);
      }
    });
  });

});
Cypress.Commands.add('DeletedFinanceurFormDetails', (libellesearch) => {
  cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);

  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
      cy.log(`Financeur avec libellé non trouvé`);
      return;
    }
    cy.wrap(rows.first()).within(() => {
      cy.get('[title="Voir détails"]').click({ force: true });
    });
    cy.url({ timeout: 10000 }).then((visitedUrl) => {
      cy.contains('Supprimer', { timeout: 10000 }).click();
      cy.contains('Confirmer', { timeout: 10000 }).click();

      cy.visit(visitedUrl, { failOnStatusCode: false });

      cy.contains('Accès refusé ou page non trouvée').should('be.visible');
    });
  });
});
Cypress.Commands.add('filterFinanceur', (typeFinanceur = null) => {
 cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  if (typeFinanceur === 'random') {
    cy.get('#type').find('option').then(options => {
      const validOptions = [...options].filter(o => o.value);
      const random = validOptions[Math.floor(Math.random() * validOptions.length)].value;
      cy.get('#type').select(random);
    });
  }
  else if (typeFinanceur) {
    cy.get('#type').select(typeFinanceur);
  }

  cy.get('#filter').click();
  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || rows.text().includes("Aucune donnée disponible dans le tableau")) {
      cy.log(`Aucun financeur relative au filtre est trouvée`);
    } else {
      cy.log(`exist des financeur relative au filtre séléctionnée`);
    }
  });
  cy.contains('Réinitialiser').click();
});
Cypress.Commands.add('searchFinanceurFromList', (searchvaliddata) => {
  const fields = [
    'libelle',
    'type',
    'contactList'
  ];

  fields.forEach((field) => {
    if (searchvaliddata[field]) {
      cy.get('input[type=search]').clear().type(searchvaliddata[field]);
      cy.wait(500);
      cy.get('table tbody', { timeout: 1000 }).then(($tbody) => {
        const $rows = $tbody.find('tr');
        if ($rows.length === 0 || $rows.text().includes('Aucune entrée correspondante trouvée')) {
          cy.log(`Aucun financeur relatif à la recherche est trouvé`);
        } else {
          cy.contains(searchvaliddata[field]).should('exist');
          cy.log(`Des financeurs relatifs à la recherche sélectionnée existent`);
        }
      });
    }
  });

});
Cypress.Commands.add('paginationFinanceur', () => {

  const nbritems = ["25", "10"];

  nbritems.forEach((item) => {
    cy.get('select[id=dt-length-0]').select(item);
    cy.get('#datatable_financeurs_wrapper tbody tr').then((rows) => {
      const rowCount = rows.length;
      cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
    });
  });
});
Cypress.Commands.add('trieListFinanceur', (columnName, order) => {
  cy.get('table thead th').contains(columnName).then(($th) => {
    cy.wrap($th).click({ force: true }); // ( tri asc)

    if (order === 'desc') {
      cy.wrap($th).click({ force: true });
    }

    cy.log(`Tri effectué sur la colonne "${columnName}" en ordre "${order}"`);
  });
});
Cypress.Commands.add('createTypeFinanceur', (
  libelle,
  statut,
) => {
   cy.get('a[href*="/crm/type-financeur"]').first().click({force: true });
        cy.get('a[href*="/crm/type-financeur/ajouter"]').first().click({force: true });
  if (libelle) cy.get('#type_financeur_label').type(libelle);
  if (statut) cy.get('#type_financeur_status').select(statut);

});
Cypress.Commands.add('editTypeFinanceur', (
  libellesearch,
  libelle,
  statut,

) => {
  cy.get('a[href*="/crm/type-financeur"]').first().click({force: true });
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/type-financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').last().click({ force: true });
  });
  if (libelle) cy.get('#type_financeur_label').clear().type(libelle);
  if (statut) cy.get('#type_financeur_status').select(statut);
});