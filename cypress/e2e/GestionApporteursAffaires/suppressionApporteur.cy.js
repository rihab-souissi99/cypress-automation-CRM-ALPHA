
import { generateRandomEmail } from '../../support/generateEmail';
describe('Suppression d\'un Apporteur  d\'affaires', () => {
    it('supprimer un Apporteur depuis la liste des Apporteurs', () => {
        cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });

        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursvaliddata = apporteurs.validdatatypeEntreprise;
            const randomEmailApporteur = generateRandomEmail('ApporteurAffaire');

           cy.createApporteurstypeMandataire(
                apporteursvaliddata.enseigne,
                apporteursvaliddata.siren,
                apporteursvaliddata.source,
                apporteursvaliddata.responsable,
                apporteursvaliddata.rue,
                apporteursvaliddata.codePostale,
                apporteursvaliddata.pays,
                apporteursvaliddata.ville,
                apporteursvaliddata.iban,
                apporteursvaliddata.interlocuteur,
                apporteursvaliddata.type,
                apporteursvaliddata.telephone,
                randomEmailApporteur,
                apporteursvaliddata.activitePrincipale,
                apporteursvaliddata.siteWeb,
                apporteursvaliddata.typeCommission,
                apporteursvaliddata.valeurCommission,
                apporteursvaliddata.zone,
                apporteursvaliddata.reconductionTacite,
                apporteursvaliddata.conditionRemuneration,
                apporteursvaliddata.derogatoire,
                apporteursvaliddata.commentaire,
                apporteursvaliddata.kbi,
                apporteursvaliddata.assujetti,
                apporteursvaliddata.cniDirigeant,
                apporteursvaliddata.sensibiliteFonction,
                apporteursvaliddata.ppeHautRisques,
                apporteursvaliddata.sensibiliteMetier,
                apporteursvaliddata.sensibiliteGeographique,
                apporteursvaliddata.isValide,
                apporteursvaliddata.dateSignatureConvention,
                apporteursvaliddata.commentairesZoneControle
            );
            cy.get('[id="apporteur_affaire_save"]').click();
             cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
            cy.DeletedApporteurFromList(
                randomEmailApporteur,
            );
            cy.contains('La suppression a été effectuée avec succès').should('be.visible');
        });
    });
    //22-6-later 
   // it('supprimer un Apporteur depuis les détails Apporteurs', () => {
    //     cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });

    //     cy.fixture('apporteurs').then((apporteurs) => {
    //         const apporteursvaliddata = apporteurs.validdata;
    //         const randomEmailApporteur = generateRandomEmail('ApporteurAffaire');

    //         cy.createApporteurstypeMandataire(
    //             apporteursvaliddata.enseigne,
    //             apporteursvaliddata.siren,
    //             apporteursvaliddata.source,
    //             apporteursvaliddata.responsable,
    //             apporteursvaliddata.rue,
    //             apporteursvaliddata.codePostale,
    //             apporteursvaliddata.pays,
    //             apporteursvaliddata.ville,
    //             apporteursvaliddata.iban,
    //             apporteursvaliddata.interlocuteur,
    //             apporteursvaliddata.type,
    //             apporteursvaliddata.telephone,
    //             randomEmailApporteur,
    //             apporteursvaliddata.activitePrincipale,
    //             apporteursvaliddata.siteWeb,
    //             apporteursvaliddata.typeCommission,
    //             apporteursvaliddata.valeurCommission,
    //             apporteursvaliddata.zone,
    //             apporteursvaliddata.reconductionTacite,
    //             apporteursvaliddata.conditionRemuneration,
    //             apporteursvaliddata.derogatoire,
    //             apporteursvaliddata.commentaire,
    //             apporteursvaliddata.kbi,
    //             apporteursvaliddata.assujetti,
    //             apporteursvaliddata.cniDirigeant,
    //             apporteursvaliddata.sensibiliteFonction,
    //             apporteursvaliddata.ppeHautRisques,
    //             apporteursvaliddata.sensibiliteMetier,
    //             apporteursvaliddata.sensibiliteGeographique,
    //             apporteursvaliddata.isValide,
    //             apporteursvaliddata.dateSignatureConvention,
    //             apporteursvaliddata.commentairesZoneControle
    //         );
    //         cy.get('[id="apporteur_affaire_save"]').click();
    //         cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
    //         cy.DeletedApporteurFormDetails(
    //             randomEmailApporteur,
    //         );
    //     });
    // });
});