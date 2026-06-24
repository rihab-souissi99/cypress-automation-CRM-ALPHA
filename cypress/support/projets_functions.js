Cypress.Commands.add('createProjectFromClient', (
    nomProjet,
    responsable,
    secteurActivite,
    provenance,
    DeminationSociale,
    siren,
    dateLancement,
    dateCloture,
    besoins,
    montantInvestGlobal,
    montantApportPersonnel,
    beneficeAides,
    detailsBesoins,
    banqueProfessionnel,
    banquPrive,
    revenusActivite,
    autresRevenusNet,
    commentaire
) => {

    cy.get('input[id=projet_nom]').type(nomProjet);
    cy.wait(500);
    if (responsable) {
        cy.get('.select2-selection--multiple').first().click();
        cy.get('.select2-container--open .select2-search__field').type(`${responsable}{enter}`).blur();
    }
    cy.get('#projet_secteurActivite').type(secteurActivite);
    cy.get('#projet_provenance').type(provenance);
    cy.get('input[id=projet_denominationSociale]').type(DeminationSociale);
    cy.get('input[id=projet_SIREN]').type(siren);
    cy.get('input[id=projet_dateLancement]').type(dateLancement);
    cy.get('#projet_dateCloture').type(dateCloture);
    if (besoins) {
        cy.get('#select2-projet_besoins-container').parents('.select2-selection--multiple').click();
        cy.get('.select2-container--open .select2-search__field').type(`${besoins}{enter}`);
    }
    cy.get('input[id=projet_montantInvestisementGlobal]').type(montantInvestGlobal);
    cy.get('input[id=projet_montantApportPersonnel]').type(montantApportPersonnel);
    // cy.get('input[id=projet_besoinFinancement]').type(besoinsFinancement);
    cy.get('#projet_beneficieAidesFinancieres').type(beneficeAides);
    cy.get('#projet_details').type(detailsBesoins);
    cy.get('#projet_banqueProfesionnel').type(banqueProfessionnel);
    cy.get('#projet_banquePrive').type(banquPrive);
    cy.get('#projet_revenusNetsAnnuels').type(revenusActivite);
    cy.get('#projet_autreRevenuesAnnuels').type(autresRevenusNet);
    cy.get('#projet_commentaire').type(commentaire);

});
Cypress.Commands.add('createProject', (
    nomProjet,
    client,
    DeminationSociale,
   
) => {

    cy.get('input[id=projet_nom]').type(nomProjet);
    cy.get('#projet_client').select(1);  
    cy.get('input[id=projet_denominationSociale]').type(DeminationSociale);
    

});


