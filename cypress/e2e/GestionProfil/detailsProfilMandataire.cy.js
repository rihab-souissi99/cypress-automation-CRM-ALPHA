describe('Vérifier le profil d\'un mandataire', () => {

    it("Vérifier que le mandataire n'a pas le droit de modifier son profil  ", () => {
         cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.get('#mandataire_raisonSociale').should('not.exist');
        cy.get('#mandataire_siren').should('not.exist');
        cy.get('#mandataire_firstName').should('not.exist');
        cy.get('#mandataire_lastName').should('not.exist');
        cy.get('#mandataire_email').should('not.exist');
        cy.get('#mandataire_status').should('not.exist');
        cy.get('#mandataire_emailPersonnel').should('not.exist');
        cy.get('#mandataire_telephone').should('not.exist');
        cy.get('#mandataire_rue').should('not.exist');
        cy.get('#mandataire_codePostal').should('not.exist');
        cy.get('#mandataire_ville').should('not.exist');
        cy.get('#mandataire_pays').should('not.exist');
        cy.get('#mandataire_IBAN').should('not.exist');
        cy.get('#mandataire_etp').should('not.exist');
        cy.get('#mandataire_dateSignatureConvention').should('not.exist');
        cy.get('#mandataire_oriasNumber').should('not.exist');
        cy.get('#mandataire_oriasCategory').should('not.exist');
        cy.get('#mandataire_isRcPro').should('not.exist');
        cy.get('#mandataire_carteVisite').should('not.exist');
        cy.get('#mandataire_renouvellementOrias').should('not.exist');
        cy.get('#mandataire_rcProDate').should('not.exist');
        cy.get('#mandataire_mediateurConsommation').should('not.exist');
        cy.get('#mandataire_formationContinueDate').should('not.exist');
        cy.get('#mandataire_associationPro').should('not.exist');


    });
});
