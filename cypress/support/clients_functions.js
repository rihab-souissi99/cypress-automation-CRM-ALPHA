Cypress.Commands.add('createClient', (
    nom,
    prenom,
    email,
    statut,
    telephone,
    source,
    commentaire,
    responsable,
    dateNaissance,
    lieuNaissance,
    nationalite,
    rue,
    codePostale,
    ville,
    pays,
    etatCivile,
    residencePrincipale,
 
) => {
     cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('a[href*="/crm/clients/ajouter"]').first().click({force: true });
    if (nom) cy.get('input[id=client_lastName]').type(nom);
    if (prenom) cy.get('input[id=client_firstName]').type(prenom);
    if (email) cy.get('input[id=client_email]').type(email);
    if (statut) cy.get('#client_status').select(statut);
    if (telephone) cy.get('input[id=client_telephone1]').type(telephone);
    if (source) cy.get('#client_source').select(source);
    if (commentaire) cy.get('#client_commentaire').type(commentaire);
    if (responsable) {
        cy.get('.select2-selection--multiple').click();
        cy.get('.select2-search__field').type(`${responsable}{enter}`).blur();
    }
    if (dateNaissance) cy.get('input[id=client_dateNaissance]').type(dateNaissance);
    if (lieuNaissance) cy.get('input[id=client_lieuNaissance]').type(lieuNaissance);
    if (nationalite) cy.get('#client_nationnalite').select(nationalite);
    if (rue) cy.get('input[id=client_rue]').type(rue);
    if (codePostale) cy.get('input[id=client_codePostale]').type(codePostale);
    if (ville) cy.get('input[id=client_ville]').type(ville);
    if (pays) cy.get('#client_pays').select(pays);
    if (etatCivile) cy.get('#client_statutMarital').select(etatCivile);
    if (residencePrincipale) cy.get('#client_residencePrincipale').select(residencePrincipale);

});

Cypress.Commands.add('createClientAsMandataire', (
    nom,
    prenom,
    email,
    statut,
    telephone,
    source,
    commentaire,
    dateNaissance,
    lieuNaissance,
    nationalite,
    rue,
    codePostale,
    ville,
    pays,
    etatCivile,
    residencePrincipale,
  
) => {
     cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('a[href*="/crm/clients/ajouter"]').first().click({force: true });
    if (nom) cy.get('input[id=client_lastName]').type(nom);
    if (prenom) cy.get('input[id=client_firstName]').type(prenom);
    if (email) cy.get('input[id=client_email]').type(email);
    if (statut) cy.get('#client_status').select(statut);
    if (telephone) cy.get('input[id=client_telephone1]').type(telephone);
    if (source) cy.get('#client_source').select(source);
    if (commentaire) cy.get('#client_commentaire').type(commentaire);
    if (dateNaissance) cy.get('input[id=client_dateNaissance]').type(dateNaissance);
    if (lieuNaissance) cy.get('input[id=client_lieuNaissance]').type(lieuNaissance);
    if (nationalite) cy.get('#client_nationnalite').select(nationalite);
    if (rue) cy.get('input[id=client_rue]').type(rue);
    if (codePostale) cy.get('input[id=client_codePostale]').type(codePostale);
    if (ville) cy.get('input[id=client_ville]').type(ville);
    if (pays) cy.get('#client_pays').select(pays);
    if (etatCivile) cy.get('#client_statutMarital').select(etatCivile);
    if (residencePrincipale) cy.get('#client_residencePrincipale').select(residencePrincipale);
});

Cypress.Commands.add('EditClient', (
    emailsearh,
    nom,
    prenom,
    email,
    statut,
    telephone,
    source,
    commentaire,
    responsable,
    dateNaissance,
    lieuNaissance,
    nationalite,
    rue,
    codePostale,
    ville,
    pays,
    etatCivile,
    residencePrincipale,
   

) => {
    cy.wait(500);
        cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearh);

    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/clients/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });

    if (nom) cy.get('input[id=client_lastName]').clear().type(nom);
    if (prenom) cy.get('input[id=client_firstName]').clear().type(prenom);
    if (email) cy.get('input[id=client_email]').clear().type(email);
    if (statut) cy.get('#client_status').select(statut);
    if (telephone) cy.get('input[id=client_telephone1]').clear().type(telephone);
    if (source) cy.get('#client_source').select(source);
    if (commentaire) cy.get('#client_commentaire').clear().type(commentaire);
     if (responsable) {
        cy.get('.select2-selection--multiple').click();
        cy.get('.select2-search__field').type(`${responsable}{enter}`);
    }
    if (dateNaissance) cy.get('input[id=client_dateNaissance]').clear().type(dateNaissance);
    if (lieuNaissance) cy.get('input[id=client_lieuNaissance]').clear().type(lieuNaissance);
    if (nationalite) cy.get('#client_nationnalite').select(nationalite);
    if (rue) cy.get('input[id=client_rue]').clear().type(rue);
    if (codePostale) cy.get('input[id=client_codePostale]').clear().type(codePostale);
    if (ville) cy.get('input[id=client_ville]').clear().type(ville);
    if (pays) cy.get('#client_pays').select(pays);
    if (etatCivile) cy.get('#client_statutMarital').select(etatCivile);
    if (residencePrincipale) cy.get('#client_residencePrincipale').select(residencePrincipale);
 
});
Cypress.Commands.add('EditClientAsMandataire', (
    emailsearh,
    nom,
    prenom,
    email,
    statut,
    telephone,
    source,
    commentaire,
    dateNaissance,
    lieuNaissance,
    nationalite,
    rue,
    codePostale,
    ville,
    pays,
    etatCivile,
    residencePrincipale,
  
) => {
     cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearh);

    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/clients/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });

    if (nom) cy.get('input[id=client_lastName]').clear().type(nom);
    if (prenom) cy.get('input[id=client_firstName]').clear().type(prenom);
    if (email) cy.get('input[id=client_email]').clear().type(email);
    if (statut) cy.get('#client_status').select(statut);
    if (telephone) cy.get('input[id=client_telephone1]').clear().type(telephone);
    if (source) cy.get('#client_source').select(source);
    if (commentaire) cy.get('#client_commentaire').clear().type(commentaire);
    if (dateNaissance) cy.get('input[id=client_dateNaissance]').clear().type(dateNaissance);
    if (lieuNaissance) cy.get('input[id=client_lieuNaissance]').clear().type(lieuNaissance);
    if (nationalite) cy.get('#client_nationnalite').select(nationalite);
    if (rue) cy.get('input[id=client_rue]').clear().type(rue);
    if (codePostale) cy.get('input[id=client_codePostale]').clear().type(codePostale);
    if (ville) cy.get('input[id=client_ville]').clear().type(ville);
    if (pays) cy.get('#client_pays').select(pays);
    if (etatCivile) cy.get('#client_statutMarital').select(etatCivile);
    if (residencePrincipale) cy.get('#client_residencePrincipale').select(residencePrincipale);

});

Cypress.Commands.add('EditClient_removeResponsable', (
    emailsearh,
     nom,
    prenom,
    email,
    statut,
    telephone,
    source,
    commentaire,
    responsable,
    dateNaissance,
    lieuNaissance,
    nationalite,
    rue,
    codePostale,
    ville,
    pays,
    etatCivile,
    residencePrincipale,
  
) => {
    cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearh);
    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/clients/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });
  if (nom) cy.get('input[id=client_lastName]').clear().type(nom);
    if (prenom) cy.get('input[id=client_firstName]').clear().type(prenom);
    if (email) cy.get('input[id=client_email]').clear().type(email);
    if (statut) cy.get('#client_status').select(statut);
    if (telephone) cy.get('input[id=client_telephone1]').clear().type(telephone);
    if (source) cy.get('#client_source').select(source);
    if (commentaire) cy.get('#client_commentaire').clear().type(commentaire);
    if (responsable) {
        cy.get('.select2-selection__choice__remove').then(($btns) => {
            const total = $btns.length;

            function removeOne(index) {
                if (index < total) {
                    cy.get('.select2-selection__choice__remove').eq(0).click().then(() => {
                        removeOne(index + 1);
                    });
                }
            }

            removeOne(0)
        });
        cy.get('.select2-selection--multiple').click();
    }
    if (dateNaissance) cy.get('input[id=client_dateNaissance]').clear().type(dateNaissance);
    if (lieuNaissance) cy.get('input[id=client_lieuNaissance]').clear().type(lieuNaissance);
    if (nationalite) cy.get('#client_nationnalite').select(nationalite);
    if (rue) cy.get('input[id=client_rue]').clear().type(rue);
    if (codePostale) cy.get('input[id=client_codePostale]').clear().type(codePostale);
    if (ville) cy.get('input[id=client_ville]').clear().type(ville);
    if (pays) cy.get('#client_pays').select(pays);
    if (etatCivile) cy.get('#client_statutMarital').select(etatCivile);
    if (residencePrincipale) cy.get('#client_residencePrincipale').select(residencePrincipale);
});
Cypress.Commands.add('ShowClient', (
    expectedData = {}
) => {
   
cy.contains('dt', 'Nom').next('dd').invoke('text').should('eq', expectedData.nom);
cy.contains('dt', 'Prénom').next('dd').invoke('text').should('eq', expectedData.prenom);
cy.contains('dd', 'Téléphone').next('dd').invoke('text').should('eq', expectedData.telephone);
cy.contains('dd', 'Source').next('dd').invoke('text').should('eq', expectedData.source);
cy.contains('dd', 'Commentaire :').parent().next('dl').find('dd').invoke('text').should('eq', expectedData.commentaire);
cy.contains('dd', 'Date de naissance').next('dd').invoke('text').then(text => {
    const [day, month, year] = text.trim().split('/');
    const isoDate = `${year}-${month}-${day}`;
    expect(isoDate).to.eq(expectedData.dateNaissance);
  });
cy.contains('dd', 'Lieu de naissance').next('dd').invoke('text').should('eq', expectedData.lieuNaissance);
cy.contains('dd', 'Pays de nationalité').next('dd').invoke('text').should('eq', expectedData.nationalite);
cy.contains('dd', 'Rue').next('dd').invoke('text').should('eq', expectedData.rue);
cy.contains('dd', 'Code postal').next('dd').invoke('text').should('eq', expectedData.codePostale);
cy.contains('dd', 'Ville').next('dd').invoke('text').should('eq', expectedData.ville);
cy.contains('dd', 'Pays').next('dd').invoke('text').should('eq', expectedData.pays);
cy.contains('dd', 'Situation matrimoniale').next('dd').invoke('text').should('eq', expectedData.etatCivile);
cy.contains('dd', 'Résidence principale ').next('dd').invoke('text').should('eq', expectedData.residencePrincipale);

});
Cypress.Commands.add('ShowClientAsMandataire', (
    expectedData = {}
) => {
cy.contains('dt', 'Nom').next('dd').invoke('text').should('eq', expectedData.nom);
cy.contains('dt', 'Prénom').next('dd').invoke('text').should('eq', expectedData.prenom);
cy.contains('dd', 'Téléphone').next('dd').invoke('text').should('eq', expectedData.telephone);
cy.contains('dd', 'Source').next('dd').invoke('text').should('eq', expectedData.source);
cy.contains('dd', 'Commentaire :').parent().next('dl').find('dd').invoke('text').should('eq', expectedData.commentaire);
cy.contains('dd', 'Date de naissance').next('dd').invoke('text').then(text => {
    const [day, month, year] = text.trim().split('/');
    const isoDate = `${year}-${month}-${day}`;
    expect(isoDate).to.eq(expectedData.dateNaissance);
  });
cy.contains('dd', 'Lieu de naissance').next('dd').invoke('text').should('eq', expectedData.lieuNaissance);
cy.contains('dd', 'Pays de nationalité').next('dd').invoke('text').should('eq', expectedData.nationalite);
cy.contains('dd', 'Rue').next('dd').invoke('text').should('eq', expectedData.rue);
cy.contains('dd', 'Code postal').next('dd').invoke('text').should('eq', expectedData.codePostale);
cy.contains('dd', 'Ville').next('dd').invoke('text').should('eq', expectedData.ville);
cy.contains('dd', 'Pays').next('dd').invoke('text').should('eq', expectedData.pays);
cy.contains('dd', 'Situation matrimoniale').next('dd').invoke('text').should('eq', expectedData.etatCivile);
cy.contains('dd', 'Résidence principale ').next('dd').invoke('text').should('eq', expectedData.residencePrincipale);



});
Cypress.Commands.add('filterClientAsAdmin', (status, responsable = null) => {
     cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('select[id=status]').select(status);
    if (responsable === 'random') {
        cy.get('#responsable').find('option').then(options => {
            const validOptions = [...options].filter(o => o.value);
            const random = validOptions[Math.floor(Math.random() * validOptions.length)].value;
            cy.get('#responsable').select(random);
        });
    }
    else if (responsable) {
        cy.get('#responsable').select(responsable);
    }

     cy.get('#filter').click();
    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune donnée disponible dans le tableau")) {
            cy.log(`Aucun utilisateur relative au filtre est trouvée`);
        } else {
            cy.log(`exist des clients relative au filtre séléctionnée`);
        }
    });
});
Cypress.Commands.add('filterClientAsMandataire', (status) => {
   cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('select[id=status]').select(status);
    cy.get('#filter').click();
    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune donnée disponible dans le tableau")) {
            cy.log(`Aucun utilisateur relative au filtre est trouvée`);
        } else {
            cy.log(`exist des clients relative au filtre séléctionnée`);
        }

    });
});
Cypress.Commands.add('searchFromList', (searchvaliddata) => {
    const fields = [
        'nom',
        'telephone',
        'statut',
    ];

    fields.forEach((field) => {
        cy.get('input[type="search"]').clear().type(searchvaliddata[field]);
        cy.contains(searchvaliddata[field]).should('be.visible');
    });
});
Cypress.Commands.add('paginationClient', () => {

    const nbritems = ["25", "10"];

    nbritems.forEach((item) => {
        cy.get('select[id=dt-length-0]').select(item);
        cy.get('#datatable_clients tbody tr').then((rows) => {
            const rowCount = rows.length;
            cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
        });
    });
});
Cypress.Commands.add('trieListClient', (colonename) => {
    cy.get('table thead th').contains(colonename).click({ force: true });
    cy.log('Le tri a été effectué ');

});
Cypress.Commands.add('DeletedClientFromList', (emailsearch) => {
    cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);

    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`client avec l'email non trouvé`);
        } else {
            cy.wrap(rows.first()).within(() => {
                cy.get('i.delete').click({ force: true });
            });
            cy.contains('Confirmer').click();
        }
        cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
        cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
            const newRows = $newTbody.find('tr');

            if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
                cy.log(`le client avec l'email ${emailsearch} a été supprimé avec succès`);
            } else {
                cy.log(`le client avec l'email ${emailsearch} n'a pas été supprimé`);
            }
        });
    });

});
Cypress.Commands.add('DeletedClientFormDetails', (emailsearch) => {
        cy.url({ timeout: 10000 }).then((visitedUrl) => {
            cy.contains('Supprimer', { timeout: 10000 }).click();
            cy.contains('Confirmer', { timeout: 10000 }).click();

            cy.visit(visitedUrl, { failOnStatusCode: false });

            cy.contains('Accès refusé ou page non trouvée').should('be.visible');
        });
    // });
});
