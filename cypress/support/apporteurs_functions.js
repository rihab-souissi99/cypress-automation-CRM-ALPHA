Cypress.Commands.add('createApporteurstypeMandataire', (
  enseigne,
  siren,
  source,
  responsable,
  rue,
  codePostale,
  pays,
  ville,
  iban,
  interlocuteur,
  type,
  telephone,
  email,
  activitePrincipale,
  siteWeb,
  typeCommission,
  valeurCommission,
  zone,
  reconductionTacite,
  conditionRemuneration,
  derogatoire,
  commentaire,
  kbi,
  assujetti,
  cniDirigeant,
  sensibiliteFonction,
  ppeHautRisques,
  sensibiliteMetier,
  sensibiliteGeographique,
  isValide,
  dateSignatureConvention,
  commentairesZoneControle
) => {
  cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
  cy.get('a[href*="/crm/apporteur-affaire/ajouter"]').first().click({force: true });
  cy.get('#apporteur_affaire_enseigne').type(enseigne);
  cy.get('#apporteur_affaire_SIREN').type(siren);
  cy.get('#apporteur_affaire_source').select(source);
  cy.get('#apporteur_affaire_responsable option')
    .should('have.length.greaterThan', 1)
    .then($opts => {
      const firstRealValue = $opts.eq(1).val();
      cy.get('#apporteur_affaire_responsable').select(firstRealValue, { force: true });
    });

  cy.get('#apporteur_affaire_rue').type(rue);
  cy.get('#apporteur_affaire_codePostal').type(codePostale);
  cy.get('#apporteur_affaire_pays').type(pays);
  cy.get('#apporteur_affaire_ville').type(ville);
  cy.get('#apporteur_affaire_IBAN').type(iban);
  cy.get('#apporteur_affaire_interlocuteur').type(interlocuteur);
  cy.get('#apporteur_affaire_type').select(type);
  cy.get('#apporteur_affaire_telephone').type(telephone);
  cy.get('#apporteur_affaire_email').type(email);
  cy.get('#apporteur_affaire_activitePrincipale').type(activitePrincipale);
  cy.get('#apporteur_affaire_siteWeb').type(siteWeb);
  cy.get('#apporteur_affaire_typeCommission').select(typeCommission);
  cy.get('#apporteur_affaire_valeurCommission').type(valeurCommission);
  cy.get('#apporteur_affaire_zoneCouverture').select(zone);
  cy.get('#apporteur_affaire_conditionReconduction').select(reconductionTacite);
  cy.get('#apporteur_affaire_conditionRemuneration').type(conditionRemuneration);
  cy.get('#apporteur_affaire_derogatoire').select(derogatoire);
  cy.get('#apporteur_affaire_commentaires').type(commentaire);
  cy.get('#apporteur_affaire_kbi').select(kbi);
  cy.get('#apporteur_affaire_assujetti').select(assujetti);
  cy.get('#apporteur_affaire_cniDirigeant').select(cniDirigeant);
  cy.get('#apporteur_affaire_sensibiliteFonction').select(sensibiliteFonction);
  cy.get('#apporteur_affaire_ppeHautRisques').select(ppeHautRisques);
  cy.get('#apporteur_affaire_sensibiliteMetier').select(sensibiliteMetier);
  cy.get('#apporteur_affaire_sensibiliteGeographique').select(sensibiliteGeographique);
  cy.get('#apporteur_affaire_isValide').select(isValide);
  cy.get('#apporteur_affaire_dateSignatureConvention').type(dateSignatureConvention);
  cy.get('#apporteur_affaire_commentairesZoneControle').type(commentairesZoneControle);

});
Cypress.Commands.add('createApporteurstypeMSFI', (
  enseigne,
  siren,
  source,
  responsable,
  rue,
  codePostale,
  pays,
  ville,
  iban,
  interlocuteur,
  type,
  telephone,
  email,
  activitePrincipale,
  siteWeb,
  typeCommission,
  valeurCommission,
  zone,
  reconductionTacite,
  conditionRemuneration,
  derogatoire,
  commentaire,
  kbi,
  assujetti,
  cniDirigeant,
  sensibiliteFonction,
  ppeHautRisques,
  sensibiliteMetier,
  sensibiliteGeographique,
  isValide,
  dateSignatureConvention,
  commentairesZoneControle
) => {
 cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
  cy.get('a[href*="/crm/apporteur-affaire/ajouter"]').first().click({force: true });
  cy.get('#apporteur_affaire_enseigne').type(enseigne);
  cy.get('#apporteur_affaire_SIREN').type(siren);
  cy.get('#apporteur_affaire_source').select(source);
  cy.get('#apporteur_affaire_responsable option:not([value=""]):not(.d-none)', { timeout: 500 })
    .should('be.visible')
    .then(options => {
      const firstVisibleValue = options[0].value;
      cy.get('#apporteur_affaire_responsable')
        .select(firstVisibleValue, { force: true });
    });

  cy.get('#apporteur_affaire_rue').type(rue);
  cy.get('#apporteur_affaire_codePostal').type(codePostale);
  cy.get('#apporteur_affaire_pays').type(pays);
  cy.get('#apporteur_affaire_ville').type(ville);
  cy.get('#apporteur_affaire_IBAN').type(iban);
  cy.get('#apporteur_affaire_interlocuteur').type(interlocuteur);
  cy.get('#apporteur_affaire_type').type(type);
  cy.get('#apporteur_affaire_telephone').type(telephone);
  cy.get('#apporteur_affaire_email').type(email);
  cy.get('#apporteur_affaire_activitePrincipale').type(activitePrincipale);
  cy.get('#apporteur_affaire_siteWeb').type(siteWeb);
  cy.get('#apporteur_affaire_typeCommission').select(typeCommission);
  cy.get('#apporteur_affaire_valeurCommission').type(valeurCommission);
  cy.get('#apporteur_affaire_zoneCouverture').type(zone);
  cy.get('#apporteur_affaire_conditionReconduction').type(reconductionTacite);
  cy.get('#apporteur_affaire_conditionRemuneration').type(conditionRemuneration);
  cy.get('#apporteur_affaire_derogatoire').type(derogatoire);
  cy.get('#apporteur_affaire_commentaires').type(commentaire);
  cy.get('#apporteur_affaire_kbi').select(kbi);
  cy.get('#apporteur_affaire_assujetti').select(assujetti);
  cy.get('#apporteur_affaire_cniDirigeant').select(cniDirigeant);
  cy.get('#apporteur_affaire_sensibiliteFonction').select(sensibiliteFonction);
  cy.get('#apporteur_affaire_ppeHautRisques').select(ppeHautRisques);
  cy.get('#apporteur_affaire_sensibiliteMetier').select(sensibiliteMetier);
  cy.get('#apporteur_affaire_sensibiliteGeographique').select(sensibiliteGeographique);
  cy.get('#apporteur_affaire_isValide').select(isValide);
  cy.get('#apporteur_affaire_dateSignatureConvention').type(dateSignatureConvention);
  cy.get('#apporteur_affaire_commentairesZoneControle').type(commentairesZoneControle);

});
Cypress.Commands.add('createApporteursForMandat', (
  enseigne,
  siren,
  source,
  responsable,
  rue,
  codePostale,
  pays,
  ville,
  iban,
  interlocuteur,
  type,
  telephone,
  email,
  activitePrincipale,
  siteWeb,
  typeCommission,
  valeurCommission,
  zone,
  reconductionTacite,
  conditionRemuneration,
  derogatoire,
  commentaire,
  kbi,
  assujetti,
  cniDirigeant,
  sensibiliteFonction,
  ppeHautRisques,
  sensibiliteMetier,
  sensibiliteGeographique,
  isValide,
  dateSignatureConvention,
  commentairesZoneControle
) => {
 cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
  cy.get('a[href*="/crm/apporteur-affaire/ajouter"]').first().click({force: true });
  cy.get('#apporteur_affaire_enseigne').type(enseigne);
  cy.get('#apporteur_affaire_SIREN').type(siren);
  cy.get('#apporteur_affaire_source').select(source);
  const target = responsable.trim();
  const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  cy.get('#apporteur_affaire_responsable option', { timeout: 10000 })
    .should($opts => {
      expect($opts.text().toLowerCase()).to.include(target.toLowerCase());
    });

  cy.get('#apporteur_affaire_responsable')
    .contains('option', new RegExp(`^${escaped}$`, 'i'))
    .then($opt => {
      cy.get('#apporteur_affaire_responsable').select($opt.val());
    });

  cy.get('#apporteur_affaire_rue').type(rue);
  cy.get('#apporteur_affaire_codePostal').type(codePostale);
  cy.get('#apporteur_affaire_pays').type(pays);
  cy.get('#apporteur_affaire_ville').type(ville);
  cy.get('#apporteur_affaire_IBAN').type(iban);
  cy.get('#apporteur_affaire_interlocuteur').type(interlocuteur);
  cy.get('#apporteur_affaire_type').select(type);
  cy.get('#apporteur_affaire_telephone').type(telephone);
  cy.get('#apporteur_affaire_email').type(email);
  cy.get('#apporteur_affaire_activitePrincipale').type(activitePrincipale);
  cy.get('#apporteur_affaire_siteWeb').type(siteWeb);
  cy.get('#apporteur_affaire_typeCommission').select(typeCommission);
  cy.get('#apporteur_affaire_valeurCommission').type(valeurCommission);
  cy.get('#apporteur_affaire_zoneCouverture').select(zone);
  cy.get('#apporteur_affaire_conditionReconduction').select(reconductionTacite);
  cy.get('#apporteur_affaire_conditionRemuneration').type(conditionRemuneration);
  cy.get('#apporteur_affaire_derogatoire').select(derogatoire);
  cy.get('#apporteur_affaire_commentaires').type(commentaire);
  cy.get('#apporteur_affaire_kbi').select(kbi);
  cy.get('#apporteur_affaire_assujetti').select(assujetti);
  cy.get('#apporteur_affaire_cniDirigeant').select(cniDirigeant);
  cy.get('#apporteur_affaire_sensibiliteFonction').select(sensibiliteFonction);
  cy.get('#apporteur_affaire_ppeHautRisques').select(ppeHautRisques);
  cy.get('#apporteur_affaire_sensibiliteMetier').select(sensibiliteMetier);
  cy.get('#apporteur_affaire_sensibiliteGeographique').select(sensibiliteGeographique);
  cy.get('#apporteur_affaire_isValide').select(isValide);
  cy.get('#apporteur_affaire_dateSignatureConvention').type(dateSignatureConvention);
  cy.get('#apporteur_affaire_commentairesZoneControle').type(commentairesZoneControle);
});
Cypress.Commands.add('editSourceApporteursToAdmin', (
  emailsearch,
  enseigne,
  siren,
  source,
  responsable,
  rue,
  codePostale,
  pays,
  ville,
  iban,
  interlocuteur,
  type,
  telephone,
  email,
  activitePrincipale,
  siteWeb,
  typeCommission,
  valeurCommission,
  zone,
  reconductionTacite,
  conditionRemuneration,
  derogatoire,
  commentaire,
  kbi,
  assujetti,
  cniDirigeant,
  sensibiliteFonction,
  ppeHautRisques,
  sensibiliteMetier,
  sensibiliteGeographique,
  isValide,
  dateSignatureConvention,
  commentairesZoneControle

) => {
   cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
  cy.get('table tbody tr').first().within(() => {
    cy.get('a[href*="/crm/apporteur-affaire/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
  });
  cy.get('#apporteur_affaire_enseigne').clear().type(enseigne);
  cy.get('#apporteur_affaire_SIREN').clear().type(siren);
  cy.get('#apporteur_affaire_source').select(source);
  cy.get('#apporteur_affaire_responsable option:not([value=""]):not(.d-none)', { timeout: 500 })
    .should('be.visible')
    .then(options => {
      const firstVisibleValue = options[0].value;
      cy.get('#apporteur_affaire_responsable')
        .select(firstVisibleValue, { force: true });
    });

  cy.get('#apporteur_affaire_rue').clear().type(rue);
  cy.get('#apporteur_affaire_codePostal').clear().type(codePostale);
  cy.get('#apporteur_affaire_pays').type(pays);
  cy.get('#apporteur_affaire_ville').clear().type(ville);
  cy.get('#apporteur_affaire_IBAN').clear().type(iban);
  cy.get('#apporteur_affaire_interlocuteur').clear().type(interlocuteur);
  cy.get('#apporteur_affaire_type').type(type);
  cy.get('#apporteur_affaire_telephone').clear().type(telephone);
  cy.get('#apporteur_affaire_email').clear().type(email);
  cy.get('#apporteur_affaire_activitePrincipale').clear().type(activitePrincipale);
  cy.get('#apporteur_affaire_siteWeb').clear().type(siteWeb);
  cy.get('#apporteur_affaire_typeCommission').select(typeCommission);
  cy.get('#apporteur_affaire_valeurCommission').clear().type(valeurCommission);
  cy.get('#apporteur_affaire_zoneCouverture').type(zone);
  cy.get('#apporteur_affaire_conditionReconduction').type(reconductionTacite);
  cy.get('#apporteur_affaire_conditionRemuneration').clear().type(conditionRemuneration);
  cy.get('#apporteur_affaire_derogatoire').type(derogatoire);
  cy.get('#apporteur_affaire_commentaires').clear().type(commentaire);
  cy.get('#apporteur_affaire_kbi').select(kbi);
  cy.get('#apporteur_affaire_assujetti').select(assujetti);
  cy.get('#apporteur_affaire_cniDirigeant').select(cniDirigeant);
  cy.get('#apporteur_affaire_sensibiliteFonction').select(sensibiliteFonction);
  cy.get('#apporteur_affaire_ppeHautRisques').select(ppeHautRisques);
  cy.get('#apporteur_affaire_sensibiliteMetier').select(sensibiliteMetier);
  cy.get('#apporteur_affaire_sensibiliteGeographique').select(sensibiliteGeographique);
  cy.get('#apporteur_affaire_isValide').select(isValide);
  if (dateSignatureConvention) {
    cy.get('#apporteur_affaire_dateSignatureConvention')
      .clear()
      .type(dateSignatureConvention);
  } else {
    cy.get('#apporteur_affaire_dateSignatureConvention').clear();
  }
  cy.get('#apporteur_affaire_commentairesZoneControle').clear().type(commentairesZoneControle);
});
Cypress.Commands.add('ShowApporteurs', (
  emailsearch,
  expectedData = {}
) => {
  cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
  cy.get('table tbody tr').first().within(() => {
  cy.get('a[href^="/crm/apporteur-affaire/"]:not([href$="/modifier"])').invoke('removeAttr', 'target').click({ force: true });

  });
  cy.contains('dd', 'Enseigne / Nom commercial:').next('dd').invoke('text').should('eq', expectedData.enseigne);
  cy.contains('dd', 'SIREN :').next('dd').invoke('text').should('eq', expectedData.siren);
  cy.contains('dd', 'Source :').next('dd').invoke('text').should('eq', expectedData.source);
  cy.contains('dd', 'Rue :').next('dd').invoke('text').should('eq', expectedData.rue);
  cy.contains('dd', 'Code postal :').next('dd').invoke('text').should('eq', expectedData.codePostale);
  cy.contains('dd', 'Ville :').next('dd').invoke('text').should('eq', expectedData.ville);
  cy.contains('dd', 'Pays :').next('dd').invoke('text').should('eq', expectedData.pays);
  cy.contains('dd', 'IBAN :').next('dd').invoke('text').should('eq', expectedData.iban);
  cy.contains('dd', 'Interlocuteur :').next('dd').invoke('text').should('eq', expectedData.interlocuteur);
  cy.contains('dd', 'Type :').next('dd').invoke('text').should('contain', expectedData.type);
  cy.contains('dd', 'Téléphone :').next('dd').invoke('text').should('eq', expectedData.telephone);
  cy.contains('dd', 'Activité Principale :').next('dd').invoke('text').should('eq', expectedData.activitePrincipale);
  cy.contains('dd', 'Site web :').next('dd').should('contain.text', expectedData.siteWeb);
  cy.contains('dd', 'Valeur de la commission :').next('dd').should('contain.text', expectedData.valeurCommission);
  cy.contains('dd', 'Zone de couverture :').next('dd').invoke('text').should('eq', expectedData.zone);
  cy.contains('dd', 'Reconduction tacite :').next('dd').invoke('text').should('eq', expectedData.reconductionTacite);
  cy.contains('dd', 'Condition de rémunération :').next('dd').invoke('text').should('eq', expectedData.conditionRemuneration);
  cy.contains('dd', 'Dérogatoire :').next('dd').invoke('text').should('eq', expectedData.derogatoire);
  cy.contains('dd', 'Commentaire :').parent().next('dl').find('dd').invoke('text').should('eq', expectedData.commentaire);
  cy.contains('dd', 'Kbis de moins de 3 mois :').next('dd').invoke('text').should('eq', expectedData.kbi);
  cy.contains('dd', 'Statut assujetti :').next('dd').invoke('text').should('eq', expectedData.assujetti);
  cy.contains('dd', 'CNI du ou des dirigeants :').next('dd').invoke('text').should('eq', expectedData.cniDirigeant);
  cy.contains('dd', 'Sensibilité fonction :').next('dd').invoke('text').should('eq', expectedData.sensibiliteFonction);
  cy.contains('dd', 'PPE haut risques :').next('dd').invoke('text').should('eq', expectedData.ppeHautRisques);
  cy.contains('dd', 'Sensibilité métier :').next('dd').invoke('text').should('eq', expectedData.sensibiliteMetier);
  cy.contains('dd', 'Sensibilité géographique :').next('dd').invoke('text').should('eq', expectedData.sensibiliteGeographique);
  cy.contains('dd', 'Apporteur validé :').next('dd').invoke('text').should('eq', expectedData.isValide);
  cy.contains('dd', 'Date de la signature de la convention :').next('dd').invoke('text').then(text => {
    const [day, month, year] = text.trim().split('/');
    const isoDate = `${year}-${month}-${day}`;
    expect(isoDate).to.eq(expectedData.dateSignatureConvention);
  });
  cy.contains('dd', 'Commentaire zone de contrôle :').parent().next('dl').find('dd').invoke('text').should('eq', expectedData.commentairesZoneControle);


});
Cypress.Commands.add('ShowApporteursAsMandataire', (
  emailsearch,
  expectedData = {}
) => {
  cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
  cy.get('table tbody tr').first().within(() => {
   cy.get('a[href^="/crm/apporteur-affaire/"]:not([href$="/modifier"])').invoke('removeAttr', 'target').click({ force: true });

  });
  cy.contains('dd', 'Enseigne / Nom commercial:').next('dd').invoke('text').should('eq', expectedData.enseigne);
  cy.contains('dd', 'SIREN :').next('dd').invoke('text').should('eq', expectedData.siren);
  cy.contains('dd', 'Rue :').next('dd').invoke('text').should('eq', expectedData.rue);
  cy.contains('dd', 'Code postal :').next('dd').invoke('text').should('eq', expectedData.codePostale);
  cy.contains('dd', 'Ville :').next('dd').invoke('text').should('eq', expectedData.ville);
  cy.contains('dd', 'Pays :').next('dd').invoke('text').should('eq', expectedData.pays);
  cy.contains('dd', 'IBAN :').next('dd').invoke('text').should('eq', expectedData.iban);
  cy.contains('dd', 'Interlocuteur :').next('dd').invoke('text').should('eq', expectedData.interlocuteur);
  cy.contains('dd', 'Type :').next('dd').invoke('text').should('contain', expectedData.type);
  cy.contains('dd', 'Téléphone :').next('dd').invoke('text').should('eq', expectedData.telephone);
  cy.contains('dd', 'Activité Principale :').next('dd').invoke('text').should('eq', expectedData.activitePrincipale);
  cy.contains('dd', 'Site web :').next('dd').should('contain.text', expectedData.siteWeb);
  cy.contains('dd', 'Valeur de la commission :').next('dd').should('contain.text', expectedData.valeurCommission);
  cy.contains('dd', 'Zone de couverture :').next('dd').invoke('text').should('eq', expectedData.zone);
  cy.contains('dd', 'Reconduction tacite :').next('dd').invoke('text').should('eq', expectedData.reconductionTacite);
  cy.contains('dd', 'Condition de rémunération :').next('dd').invoke('text').should('eq', expectedData.conditionRemuneration);
  cy.contains('dd', 'Dérogatoire :').next('dd').invoke('text').should('eq', expectedData.derogatoire);
  cy.contains('dd', 'Commentaire :').parent().next('dl').find('dd').invoke('text').should('eq', expectedData.commentaire);
  cy.contains('dd', 'Kbis de moins de 3 mois :').next('dd').invoke('text').should('eq', expectedData.kbi);
  cy.contains('dd', 'Statut assujetti :').next('dd').invoke('text').should('eq', expectedData.assujetti);
  cy.contains('dd', 'CNI du ou des dirigeants :').next('dd').invoke('text').should('eq', expectedData.cniDirigeant);
  cy.contains('dd', 'Sensibilité fonction :').next('dd').invoke('text').should('eq', expectedData.sensibiliteFonction);
  cy.contains('dd', 'PPE haut risques :').next('dd').invoke('text').should('eq', expectedData.ppeHautRisques);
  cy.contains('dd', 'Sensibilité métier :').next('dd').invoke('text').should('eq', expectedData.sensibiliteMetier);
  cy.contains('dd', 'Sensibilité géographique :').next('dd').invoke('text').should('eq', expectedData.sensibiliteGeographique);
  cy.contains('dd', 'Apporteur validé :').next('dd').invoke('text').should('eq', expectedData.isValide);
  cy.contains('dd', 'Date de la signature de la convention :').next('dd').invoke('text').then(text => {
    const [day, month, year] = text.trim().split('/');
    const isoDate = `${year}-${month}-${day}`;
    expect(isoDate).to.eq(expectedData.dateSignatureConvention);
  });
  cy.contains('dd', 'Commentaire zone de contrôle :').parent().next('dl').find('dd').invoke('text').should('eq', expectedData.commentairesZoneControle);


});
Cypress.Commands.add('DeletedApporteurFromList', (emailsearch) => {
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);

  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || rows.text().includes("Aucune entrée correspondante trouvée")) {
      cy.log(`Apporteur avec ce email non trouvé`);
    } else {
      cy.wrap(rows.first()).within(() => {
        cy.get('button.btn-transparent').click({ force: true });
      });
      cy.contains('Confirmer').click();
    }
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);
    cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
      const newRows = $newTbody.find('tr');

      if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
        cy.log(`Apporteur avec email ${emailsearch} a été supprimé avec succès`);
      } else {
        cy.log(`Apporteur avec email ${libellesearch} n'a pas été supprimé`);
      }
    });
  });

});
Cypress.Commands.add('DeletedApporteurFormDetails', (emailsearch) => {
  cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(emailsearch);

  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
      cy.log(`Apporteur" avec email non trouvé`);
      return;
    }
    cy.wrap(rows.first()).within(() => {
     cy.get('a[href^="/crm/apporteur-affaire/"]:not([href$="/modifier"])').invoke('removeAttr', 'target').click({ force: true });
    });
    cy.url({ timeout: 10000 }).then((visitedUrl) => {
      cy.contains('Supprimer', { timeout: 10000 }).click();
      cy.contains('Confirmer', { timeout: 10000 }).click();

      cy.visit(visitedUrl, { failOnStatusCode: false });

      cy.contains('Accès refusé ou page non trouvée').should('be.visible');
    });
  });
});
Cypress.Commands.add('filterApporteur', (typeApporteur = null) => {
   cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
  if (typeApporteur === 'random') {
    cy.get('#responsable').find('option').then(options => {
      const validOptions = [...options].filter(o => o.value);
      const random = validOptions[Math.floor(Math.random() * validOptions.length)].value;
      cy.get('#responsable').select(random);
    });
  }
  else if (typeApporteur) {
    cy.get('#responsable').select(typeApporteur);
  }

  cy.get('#filter').click();
  cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
    const rows = $tbody.find('tr');

    if (rows.length === 0 || rows.text().includes("Aucune donnée disponible dans le tableau")) {
      cy.log(`Aucun apporteur relative au filtre est trouvée`);
    } else {
      cy.log(`exist des apporteurs relative au filtre séléctionnée`);
    }
  });
  cy.contains('Réinitialiser').click();
});