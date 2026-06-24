Cypress.Commands.add('createContactFinanceur', (
  libellesearch,
  nom,
  prenom,
  email,
  fonction,
  telephone,
  zoneGéographique,
  pourcentageRemunération,
  plafond,
  commentaire

) => {
   cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
  });
  cy.get('a[href*="/crm/financeur/"][href$="/contact-financeur/ajouter"]').invoke('removeAttr', 'target').click({ force: true });
  if (nom) cy.get('input[id=contact_financeur_nom]').type(nom);
  if (prenom) cy.get('input[id=contact_financeur_prenom]').type(prenom);
  if (email) cy.get('input[id=contact_financeur_email]').type(email);
  if (fonction) cy.get('input[id=contact_financeur_fonction]').type(fonction);
  if (telephone) cy.get('input[id=contact_financeur_phone]').type(telephone);
  if (zoneGéographique) cy.get('input[id=contact_financeur_zoneGeo]').type(zoneGéographique);
  if (pourcentageRemunération) cy.get('input[id=contact_financeur_pourcentageRemuneration]').type(pourcentageRemunération);
  if (plafond) cy.get('input[id=contact_financeur_plafond]').type(plafond);
  if (commentaire) cy.get('textarea[id=contact_financeur_commentaire]').type(commentaire);
});
Cypress.Commands.add('editContactFinanceur', (
  libellesearch,
  emailsearch,
  nom,
  prenom,
  email,
  fonction,
  telephone,
  zoneGéographique,
  pourcentageRemunération,
  plafond,
  commentaire

) => {
  cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
  });

  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').should('be.visible').invoke('removeAttr', 'target').click({ force: true });
  });
  if (nom) cy.get('input[id=contact_financeur_nom]').clear().type(nom);
  if (prenom) cy.get('input[id=contact_financeur_prenom]').clear().type(prenom);
  if (email) cy.get('input[id=contact_financeur_email]').clear().type(email);
  if (fonction) cy.get('input[id=contact_financeur_fonction]').clear().type(fonction);
  if (telephone) cy.get('input[id=contact_financeur_phone]').clear().type(telephone);
  if (zoneGéographique) cy.get('input[id=contact_financeur_zoneGeo]').clear().type(zoneGéographique);
  if (pourcentageRemunération) cy.get('input[id=contact_financeur_pourcentageRemuneration]').clear().type(pourcentageRemunération);
  if (plafond) cy.get('input[id=contact_financeur_plafond]').clear().type(plafond);
  if (commentaire) cy.get('textarea[id=contact_financeur_commentaire]').clear().type(commentaire);
});
Cypress.Commands.add('DeletedContactFinanceur', (emailsearch,) => {
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
      cy.log(`le contact de cette Financeur avec ce email non trouvé`);
    } else {
      cy.wrap(rows.first()).within(() => {
        cy.get('[title="Supprimer"]').click({ force: true });
      });
      cy.contains('Confirmer').click();
    }
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
      const newRows = $newTbody.find('tr');

      if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
        cy.log(`le contact de cette Financeur avec email ${emailsearch} a été supprimé avec succès`);
      } else {
        cy.log(`le contact de cette Financeur avec email ${emailsearch} n'a pas été supprimé`);
      }
    });
  });

});
Cypress.Commands.add('searchContactFinanceur', (libellesearch ,searchvaliddata) => {
  const fields = [
    'Fonction',
    'zoneGéo',
    'rémuniration',
    'plafond',

  ];
 cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
  });

  fields.forEach((field) => {
    if (searchvaliddata[field]) {
      cy.get('input[type=search]').clear().type(searchvaliddata[field]);
      cy.wait(500);
      cy.get('table tbody', { timeout: 1000 }).then(($tbody) => {
        const $rows = $tbody.find('tr');
        if ($rows.length === 0 || $rows.text().includes('Aucune donnée disponible dans le tableau')) {
          cy.log(`Aucun contact financeur relatif à la recherche est trouvé`);
        } else {
          cy.contains(searchvaliddata[field]).should('exist');
          cy.log(`Des contacts financeurs relatifs à la recherche sélectionnée existent`);
        }
      });
    }
  });

});
Cypress.Commands.add('paginationContactFinanceur', (libellesearch ) => {
cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
  });
  const nbritems = ["25", "10"];

  nbritems.forEach((item) => {
    cy.get('select[id=dt-length-0]').select(item);
    cy.get('#datatable_contacts_financeur tbody tr').then((rows) => {
      const rowCount = rows.length;
      cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
    });
  });
});
Cypress.Commands.add('trieColonneContactFinanceur', (columnName, order) => {
  cy.get('table thead th').contains(columnName).then(($th) => {
    cy.wrap($th).click({ force: true }); // Tri asc
    if (order === 'desc') {
      cy.wrap($th).click({ force: true }); 
    }
    cy.log(`Tri effectué sur la colonne "${columnName}" en ordre "${order}"`);
  });
});
Cypress.Commands.add('searchContactFinanceurFromListFinanceur', (libellesearch,searchvaliddata) => {
  const fields = [
    'nom',
    'Fonction',
    'zoneGéo',
  
  ];
  fields.forEach((field) => {
    if (searchvaliddata[field]) {
      cy.get('#dt-search-1').clear().type(searchvaliddata[field]);
      cy.wait(500);
      cy.get('table tbody', { timeout: 1000 }).then(($tbody) => {
        const $rows = $tbody.find('tr');
        if ($rows.length === 0 || $rows.text().includes('Aucune donnée disponible dans le tableau')) {
          cy.log(`Aucun contact financeur relatif à la recherche est trouvé`);
        } else {
          cy.contains(searchvaliddata[field]).should('exist');
          cy.log(`Des contacts financeurs relatifs à la recherche sélectionnée existent`);
        }
      });
    }
  });

});
Cypress.Commands.add('paginationContactFinanceurFromListFinanceur', (libellesearch ) => {
  const nbritems = ["25", "10"];

  nbritems.forEach((item) => {
      cy.get('select[aria-controls="datatable_contacts_financeur"]', { timeout: 10000 }).should('be.visible').select(item);
    cy.get('#datatable_contacts_financeur tbody tr').then((rows) => {
      const rowCount = rows.length;
      cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
    });
  });
});

Cypress.Commands.add('paginationContactFinanceurAsMandataire', (libellesearch ) => {
cy.get('a[href*="/crm/financeur"]').first().click({force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(libellesearch);
 cy.get('[title="Voir détails"]').first().click({ force: true });
  const nbritems = ["25", "10"];

  nbritems.forEach((item) => {
    cy.get('select[id=dt-length-0]').select(item);
    cy.get('#datatable_contacts_financeur tbody tr').then((rows) => {
      const rowCount = rows.length;
      cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
    });
  });
});
Cypress.Commands.add('trieColonneContactFinanceurAsMandataire', (columnName, order) => {
  cy.get('table thead th').contains(columnName).then(($th) => {
    cy.wrap($th).click({ force: true }); // Tri asc
    if (order === 'desc') {
      cy.wrap($th).click({ force: true }); 
    }
    cy.log(`Tri effectué sur la colonne "${columnName}" en ordre "${order}"`);
  });
});