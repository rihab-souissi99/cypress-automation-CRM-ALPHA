import { generateRandomEmail } from '../../support/generateEmail';
describe('Test affichage apporteur d\'affaires', () => {
    it('Vérifier que les informations du apporteur d\'affaire sont affichées', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursvaliddata = apporteurs.validdata;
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
            cy.get('a[href*="/crm/apporteur-affaire"]').invoke('removeAttr', 'target').click({ multiple: true, force: true });
            cy.ShowApporteurs(randomEmailApporteur,apporteursvaliddata);
             cy.contains('Modifier').should('be.exist');
             cy.contains('Supprimer').should('be.exist');

        });

    });

});
