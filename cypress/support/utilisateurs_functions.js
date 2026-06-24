Cypress.Commands.add('createAdmin', (
    nom,
    prenom,
    email,
    telephone,
    AdressePostale,
    formationContinue,
    carteVisite,
    numserieordinateur
) => {
 cy.get('a[href*="/crm/utilisateurs"]').first().click({force: true });
    cy.contains('Ajouter un administrateur').click();
    if (nom) cy.get('input[id=administrateur_lastName]').type(nom);
    if (prenom) cy.get('input[id=administrateur_firstName]').type(prenom);
    if (email) cy.get('input[id=administrateur_email]').type(email);
    if (telephone) cy.get('input[id=administrateur_telephone]').type(telephone);
    if (AdressePostale) cy.get('input[id=administrateur_adressePostale]').type(AdressePostale);
    if (formationContinue) cy.get('input[id=administrateur_formationContinue]').type(formationContinue);
    if (carteVisite) cy.get('input[id=administrateur_carteVisite]').type(carteVisite);
    if (numserieordinateur) cy.get('input[id=administrateur_serieOrdinateur]').type(numserieordinateur);
});
Cypress.Commands.add('createAdmin_SendAccess', (
    nom,
    prenom,
    email,
    telephone,
    AdressePostale,
    formationContinue,
    carteVisite,
    numserieordinateur,

) => {
    cy.get('a[href*="/crm/utilisateurs"]').first().click({force: true });
    cy.contains('Ajouter un administrateur').click();
    if (nom) cy.get('input[id=administrateur_lastName]').type(nom);
    if (prenom) cy.get('input[id=administrateur_firstName]').type(prenom);
    if (email) cy.get('input[id=administrateur_email]').type(email);
    if (telephone) cy.get('input[id=administrateur_telephone]').type(telephone);
    if (AdressePostale) cy.get('input[id=administrateur_adressePostale]').type(AdressePostale);
    if (formationContinue) cy.get('input[id=administrateur_formationContinue]').type(formationContinue);
    if (carteVisite) cy.get('input[id=administrateur_carteVisite]').type(carteVisite);
    if (numserieordinateur) cy.get('input[id=administrateur_serieOrdinateur]').type(numserieordinateur);
});
Cypress.Commands.add('filterUsers', (status, role = null) => {
     cy.get('a[href*="/crm/utilisateurs"]').first().click({force: true });
    cy.get('select[id=status]').select(status);

    if (role) {
        cy.get('select[id=role]').select(role);
    }
    cy.contains('Filtrer').click();
    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune donnée disponible dans le tableau")) {
            cy.log(`Aucun utilisateur relative au filtre est trouvée`);
        } else {
            cy.log(`exist des utilisateur relative au filtre séléctionnée`);
        }

    });
});
Cypress.Commands.add('searchFromListUsers', (searchvaliddata) => {
    const fields = [
        'nom',
        'roles',
        'statut'
    ];

    fields.forEach((field) => {
        cy.get('input[type=search]').clear().type(searchvaliddata[field]);
        cy.contains(searchvaliddata[field]).should('be.visible');
    });
});
Cypress.Commands.add('pagination', () => {

    const nbritems = ["25", "10"];

    nbritems.forEach((item) => {
        cy.get('select[id=dt-length-0]').select(item);
        cy.get('#datatable_users tbody tr').then((rows) => {
            const rowCount = rows.length;
            cy.log(`Nombre de lignes affichées pour sélection ${item} : ${rowCount}`);
        });
    });
});
Cypress.Commands.add('trieList', (colonename) => {
    cy.get('table thead th').contains(colonename).click({ force: true });
    cy.log('Le tri a été effectué ');

});
Cypress.Commands.add('createMandataire', (
    raisonSociale,
    siren,
    nom,
    prenom,
    email,
    statut,
    emailPersonnel,
    telephone,
    rue,
    codePostal,
    ville,
    pays,
    iban,
    ETP,
    datesignature,
    numeroOrias,
    oriasCategory,
    RCpro,
    carteVisite,
    renouvellementOrias,
    rcProDate,
    mediateurConsommation,
    formationContinueDate,
    associationPro


) => {
    cy.get('a[href*="/crm/utilisateurs"]').first().click({force: true });
     cy.get('a[href*="/crm/mandataire/ajouter"]').first().click({force: true });
    cy.get('#mandataire_raisonSociale').type(raisonSociale);
    cy.get('#mandataire_siren').type(siren);
    cy.get('#mandataire_lastName').type(nom);
    cy.get('#mandataire_firstName').type(prenom);
    cy.get('#mandataire_email').type(email);
    cy.get('#mandataire_status').type(statut);
    cy.get('#mandataire_emailPersonnel').type(emailPersonnel);
    cy.get('#mandataire_telephone').type(telephone);
    cy.get('#mandataire_rue').type(rue);
    cy.get('#mandataire_codePostal').type(codePostal);
    cy.get('#mandataire_ville').type(ville);
    cy.get('#mandataire_pays').type(pays);
    cy.get('#mandataire_IBAN').type(iban);
    cy.get('#mandataire_etp').type(ETP);
    cy.get('#mandataire_dateSignatureConvention').type(datesignature);
    cy.get('#mandataire_oriasNumber').type(numeroOrias);
    cy.get('#mandataire_oriasCategory').select(oriasCategory);
    if (RCpro) cy.get('#mandataire_isRcPro').type(RCpro);
    cy.get('#mandataire_carteVisite').type(carteVisite);
    cy.get('#mandataire_renouvellementOrias').type(renouvellementOrias);
    cy.get('#mandataire_rcProDate').type(rcProDate);
    cy.get('#mandataire_mediateurConsommation').type(mediateurConsommation);
    cy.get('#mandataire_formationContinueDate').type(formationContinueDate);
    cy.get('#mandataire_associationPro').type(associationPro);
});
Cypress.Commands.add('EditAdmin', (
    namesearh,
    nom,
    prenom,
    email,
    telephone,
    AdressePostale,
    formationContinue,
    carteVisite,
    numserieordinateur,

) => {
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(namesearh);
    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/utilisateurs/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });
    if (email) cy.get('input[id=administrateur_email]').clear().type(email);
    if (nom) cy.get('input[id=administrateur_lastName]').clear().type(nom);
     if (prenom) cy.get('input[id=administrateur_firstName]').clear().type(prenom);
    if (telephone) cy.get('input[id=administrateur_telephone]').clear().type(telephone);
    if (AdressePostale) cy.get('input[id=administrateur_adressePostale]').clear().type(AdressePostale);
    if (formationContinue) cy.get('input[id=administrateur_formationContinue]').clear().type(formationContinue);
    if (carteVisite) cy.get('input[id=administrateur_carteVisite]').clear().type(carteVisite);
    if (numserieordinateur) cy.get('input[id=administrateur_serieOrdinateur]').clear().type(numserieordinateur);

});
Cypress.Commands.add('EditMandataire', (
    namesearh,
    raisonSociale,
    siren,
    nom,
    prenom,
    email,
    statut,
    emailPersonnel,
    telephone,
    rue,
    codePostal,
    ville,
    pays,
    iban,
    ETP,
    datesignature,
    numeroOrias,
    oriasCategory,
    RCpro,
    carteVisite,
    renouvellementOrias,
    rcProDate,
    mediateurConsommation,
    formationContinueDate,
    associationPro

) => {
    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(namesearh);
    cy.get('table tbody tr').first().within(() => {
        cy.get('a[href*="/crm/utilisateurs/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });
    if (raisonSociale) cy.get('#mandataire_raisonSociale').clear().type(raisonSociale);
    if (siren) cy.get('#mandataire_siren').clear().type(siren);
    if (nom) cy.get('#mandataire_lastName').clear().type(nom);
    if (prenom) cy.get('#mandataire_firstName').clear().type(prenom);
    if (email) cy.get('#mandataire_email').clear().type(email);
    if (statut) cy.get('#mandataire_status').type(statut);
    if (emailPersonnel) cy.get('#mandataire_emailPersonnel').clear().type(emailPersonnel);
    if (telephone) cy.get('#mandataire_telephone').clear().type(telephone);
    if (rue) cy.get('#mandataire_rue').clear().type(rue);
    if (codePostal) cy.get('#mandataire_codePostal').clear().type(codePostal);
    if (ville) cy.get('#mandataire_ville').clear().type(ville);
    if (pays) cy.get('#mandataire_pays').type(pays);
    if (iban) cy.get('#mandataire_IBAN').clear().type(iban);
    if (ETP) cy.get('#mandataire_etp').clear().type(ETP);
    if (datesignature) cy.get('#mandataire_dateSignatureConvention').clear().type(datesignature);
    if (numeroOrias) cy.get('#mandataire_oriasNumber').clear().type(numeroOrias);
    if (oriasCategory) cy.get('#mandataire_oriasCategory').type(oriasCategory);
    if (RCpro) cy.get('#mandataire_isRcPro').type(RCpro);
    if (carteVisite) cy.get('#mandataire_carteVisite').clear().type(carteVisite);
    if (renouvellementOrias) cy.get('#mandataire_renouvellementOrias').clear().type(renouvellementOrias);
    if (rcProDate) cy.get('#mandataire_rcProDate').clear().type(rcProDate);
    if (mediateurConsommation) cy.get('#mandataire_mediateurConsommation').clear().type(mediateurConsommation);
    if (formationContinueDate) cy.get('#mandataire_formationContinueDate').clear().type(formationContinueDate);
    if (associationPro) cy.get('#mandataire_associationPro').clear().type(associationPro);

});
Cypress.Commands.add('ShowAdmin', (
    emailsearch,
    expectedData = {}
) => {
    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody tr').first().within(() => {
        cy.get('[title="Voir détails"]').click({ force: true });

    });
    cy.contains('h4', 'Détails de l\'administrateur').invoke('text').should('include', expectedData.prenom).and('include', expectedData.nom);
    cy.contains('dt', 'Prénom').next('dd').invoke('text').should('eq', expectedData.prenom);
    cy.contains('dt', 'Nom').next('dd').invoke('text').should('eq', expectedData.nom)
    cy.contains('dt', 'Téléphone').next('dd').invoke('text').should('eq', expectedData.telephone)
    cy.contains('dt', 'Adresse Postale').next('dd').invoke('text').should('eq', expectedData.AdressePostale)
    cy.contains('dt', 'Formation continue').next('dd').invoke('text').should('eq', expectedData.formationContinue)
    cy.contains('dt', 'Carte de visite').next('dd').invoke('text').should('eq', expectedData.carteVisite)
    cy.contains('dt', 'Série ordinateur').next('dd').invoke('text').should('eq', expectedData.numserieordinateur)

});
Cypress.Commands.add('ShowMandataire', (
    emailsearch,
    expectedData = {}
) => {
    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody tr').first().within(() => {
        cy.get('[title="Voir détails"]').click({ force: true });

    });
    cy.contains('dt', 'Raison sociale').next('dd').invoke('text').should('eq', expectedData.raisonSociale);
    cy.contains('dt', 'SIREN').next('dd').invoke('text').should('eq', expectedData.siren);
    cy.contains('dt', 'Email personnel').next('dd').invoke('text').should('eq', expectedData.emailPersonnel);
    cy.contains('dt', 'Téléphone').next('dd').invoke('text').should('eq', expectedData.telephone);
    cy.contains('dt', 'Rue').next('dd').invoke('text').should('eq', expectedData.rue);
    cy.contains('dt', 'Code postal').next('dd').invoke('text').should('eq', expectedData.codePostal);
    cy.contains('dt', 'Ville').next('dd').invoke('text').should('eq', expectedData.ville);
    cy.contains('dt', 'Pays').next('dd').invoke('text').should('eq', expectedData.pays);
    cy.contains('dt', 'IBAN').next('dd').invoke('text').should('eq', expectedData.iban);
    cy.contains('dt', 'ETP').next('dd').invoke('text').should('eq', expectedData.ETP);
    cy.contains('dt', 'Date de signature de convention ').next('dd').invoke('text').then(text => {
        const [day, month, year] = text.trim().split('/');
        const isoDate = `${year}-${month}-${day}`;
        expect(isoDate).to.eq(expectedData.datesignature);
    });
    cy.contains('dt', 'Numéro Orias').next('dd').invoke('text').should('eq', expectedData.numeroOrias);
    cy.contains('dt', 'Catégorie Orias').next('dd').invoke('text').should('eq', expectedData.oriasCategory);
    cy.contains('dt', 'Carte de Visite').next('dd').invoke('text').should('eq', expectedData.carteVisite);
    cy.contains('dt', 'Renouvellement Orias').next('dd').invoke('text').then(text => {
        const [day, month, year] = text.trim().split('/');
        const isoDate = `${year}-${month}-${day}`;
        expect(isoDate).to.eq(expectedData.renouvellementOrias);
    });
    cy.contains('dt', 'RC Pro Date').next('dd').invoke('text').then(text => {
        const [day, month, year] = text.trim().split('/');
        const isoDate = `${year}-${month}-${day}`;
        expect(isoDate).to.eq(expectedData.rcProDate);
    });
    cy.contains('dt', 'Médiateur Consommation').next('dd').invoke('text').then(text => {
        const [day, month, year] = text.trim().split('/');
        const isoDate = `${year}-${month}-${day}`;
        expect(isoDate).to.eq(expectedData.mediateurConsommation);
    });
    cy.contains('dt', 'Formation Continue Date').next('dd').invoke('text').then(text => {
        const [day, month, year] = text.trim().split('/');
        const isoDate = `${year}-${month}-${day}`;
        expect(isoDate).to.eq(expectedData.formationContinueDate);
    });
    cy.contains('dt', 'Association Pro').next('dd').invoke('text').then(text => {
        const [day, month, year] = text.trim().split('/');
        const isoDate = `${year}-${month}-${day}`;
        expect(isoDate).to.eq(expectedData.associationPro);
    });

});
Cypress.Commands.add('DeletedUser', (emailsearch) => {
    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);

    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`Utilisateur avec l'email ${emailsearch} non trouvé`);
            return;
        }
        cy.wrap(rows.first()).within(() => {
            cy.get('i.delete').click({ force: true });
        });

        cy.contains('Confirmer').click();

        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
        cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
            const newRows = $newTbody.find('tr');

            if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
                cy.log(`Utilisateur avec l'email ${emailsearch} a été supprimé avec succès`);
            } else {
                cy.log(`Utilisateur avec l'email ${emailsearch} n'a pas été supprimé`);
            }
        });
    });
});
Cypress.Commands.add('DeletedUserFormUsersList', (emailsearch) => {
    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10500 }).should('be.visible').clear().type(emailsearch);

    cy.get('table tbody', { timeout: 10500 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`Utilisateur avec l'email ${emailsearch} non trouvé`);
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
Cypress.Commands.add('DeletedSuperAdminFormUsersList', () => {
    cy.get('input[type=search]', { timeout: 10500 }).should('be.visible').clear().type('Super admin');

    cy.get('table tbody', { timeout: 10500 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`le super admin non trouvé`);
            return;
        }
        cy.wrap(rows.first()).within(() => {
            cy.get('i.delete').should('not.be.exist');
            cy.log('ne peut pas supprimer le super admin')
        });
    });
});
Cypress.Commands.add('DeletedSuperAdminFormUsersDetails', () => {
    cy.get('input[type=search]', { timeout: 10500 }).should('be.visible').clear().type('Super admin');

    cy.get('table tbody', { timeout: 10500 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`le super admin non trouvé`);
            return;
        }
        cy.wrap(rows.first()).within(() => {
            cy.get('[title="Voir détails"]').click({ force: true });
            cy.get('button.delete').should('not.be.exist');
            cy.log('ne peut pas supprimer le super admin')
        });
    });
});
Cypress.Commands.add('SendAccess', (emailsearch) => {
    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10500 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody', { timeout: 10500 }).then(($tbody) => {
        const rows = $tbody.find('tr');

        if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
            cy.log(`Utilisateur avec l'email non trouvé`);
        } else {
            cy.wrap(rows.first()).within(() => {
                cy.get('[title="Envoyer l’accès"]').click({ force: true });

            });
            cy.contains('.jconfirm-title', 'Envoi d’accès').should('be.visible');
            cy.contains('button', 'Confirmer').should('be.visible').click();
        }
    });
});