Cypress.Commands.add('EditProfilAdmin', (
    prenom,
    nom,
    telephone,
    AdressePostale,
    formationContinue,
    carteVisite,
    numserieordinateur,

) => {
    cy.wait(500);
    cy.get('a[href*="/crm/profile"]').first().click({ force: true });

    if (prenom) cy.get('input[id=administrateur_firstName]').clear().type(prenom);
    if (nom) cy.get('input[id=administrateur_lastName]').clear().type(nom);
    if (telephone) cy.get('input[id=administrateur_telephone]').clear().type(telephone);
    if (AdressePostale) cy.get('input[id=administrateur_adressePostale]').clear().type(AdressePostale);
    if (formationContinue) cy.get('input[id=administrateur_formationContinue]').clear().type(formationContinue);
    if (carteVisite) cy.get('input[id=administrateur_carteVisite]').clear().type(carteVisite);
    if (numserieordinateur) cy.get('input[id=administrateur_serieOrdinateur]').clear().type(numserieordinateur);
});
Cypress.Commands.add('EditPassword', (
    actuelPassword,
    newPassword,
    confirmPassword

) => {
    cy.wait(500);
    cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    cy.get('#changePasswordModalButton').click();
   cy.wait(5000);
    cy.get('input[id=change_password_currentPassword]').clear().type(actuelPassword);
    cy.get('input[id=change_password_newPassword_first]').clear().type(newPassword);
    cy.get('input[id=change_password_newPassword_second]').clear().type(confirmPassword);

});

