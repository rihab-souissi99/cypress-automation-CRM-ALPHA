import { generateRandomEmail, generateRandomName } from '../../support/generateEmail';
describe('Test création apporteur d\'affaires', () => {
    let randomEmailApporteur = '';
    let apporteursvaliddata = null;
    let randomNameMandataire = '';
    let responsable = '';
    let randomEmailMandataire = '';
    let validresetpassword = '';
    it('Créer un apporteur affaires source mandatataire ', () => {
        cy.fixture('mandataire').then((mandataire) => {
            const validdata = mandataire.validdata;
            randomEmailMandataire = generateRandomEmail('mandataire');
            randomNameMandataire = generateRandomName('mandataire');
           responsable = `${randomNameMandataire} ${validdata.prenom}`;


            cy.createMandataire(
                validdata.raisonSociale,
                validdata.siren,
                randomNameMandataire,
                validdata.prenom,
                randomEmailMandataire,
                validdata.statut,
                validdata.emailPersonnel,
                validdata.telephone,
                validdata.rue,
                validdata.codePostal,
                validdata.ville,
                validdata.pays,
                validdata.iban,
                validdata.ETP,
                validdata.datesignature,
                validdata.numeroOrias,
                validdata.oriasCategory,
                validdata.RCpro,
                validdata.carteVisite,
                validdata.renouvellementOrias,
                validdata.rcProDate,
                validdata.mediateurConsommation,
                validdata.formationContinueDate,
                validdata.associationPro
            );
        });
        cy.get('[id="mandataire_save"]').click()
        cy.wait(1000)

        cy.fixture('apporteurs').then((apporteurs) => {
            randomEmailApporteur = generateRandomEmail('ApporteurAffaire');

            apporteursvaliddata = apporteurs.validdatatypeEntreprise;
            const source = ["Mandataires"]

            cy.createApporteursForMandat(
                apporteursvaliddata.enseigne,
                apporteursvaliddata.siren,
                source,
                responsable,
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
            cy.contains("L'ajout a été effectué avec succès").should('be.visible');
        });
        cy.wait(2000);
        cy.logout();
        cy.fixture('user').then((user) => {
            validresetpassword = user.validdataresetpasswod;

            cy.resetpassword(randomEmailMandataire, validresetpassword.newpassword, validresetpassword.confirmpassword);
            cy.login(randomEmailMandataire, validresetpassword.confirmpassword);
           cy.get('a[href*="/crm/apporteur-affaire"]').first().click({ force: true });
           cy.ShowApporteursAsMandataire(randomEmailApporteur, apporteursvaliddata);

        });

        cy.get('#notificationCount').click();
        cy.contains('Responsable apporteur dʼaffaires').should('be.visible');
        cy.contains('Vous avez été assigné en tant que responsable pour le suivi de l\'apporteur d\'affaires JL Réseau Affaires .').should('be.visible');

    });
});

