import { generateRandomEmail } from '../../support/generateEmail';
describe('Test Modification apporteur d\'affaires', () => {
    let randomEmailApporteur1 = '';
    it('Modifier type apporteur affaires vers type Entrepise', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursvaliddata = apporteurs.validdata;
            const source1 = ["Mandataires"]
            const source2 = ["MS-Fi"]

            randomEmailApporteur1 = generateRandomEmail('ApporteurAffaire');
            const editapporteursvaliddata = apporteurs.edittypeapporteur;

            cy.createApporteurstypeMandataire(
                apporteursvaliddata.enseigne,
                apporteursvaliddata.siren,
                source1,
                apporteursvaliddata.responsable,
                apporteursvaliddata.rue,
                apporteursvaliddata.codePostale,
                apporteursvaliddata.pays,
                apporteursvaliddata.ville,
                apporteursvaliddata.iban,
                apporteursvaliddata.interlocuteur,
                apporteursvaliddata.type,
                apporteursvaliddata.telephone,
                randomEmailApporteur1,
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

            cy.editSourceApporteursToAdmin(
                randomEmailApporteur1,
                editapporteursvaliddata.enseigne,
                editapporteursvaliddata.siren,
                source2,
                editapporteursvaliddata.responsable,
                editapporteursvaliddata.rue,
                editapporteursvaliddata.codePostale,
                editapporteursvaliddata.pays,
                editapporteursvaliddata.ville,
                editapporteursvaliddata.iban,
                editapporteursvaliddata.interlocuteur,
                editapporteursvaliddata.type,
                editapporteursvaliddata.telephone,
                randomEmailApporteur1,
                editapporteursvaliddata.activitePrincipale,
                editapporteursvaliddata.siteWeb,
                editapporteursvaliddata.typeCommission,
                editapporteursvaliddata.valeurCommission,
                editapporteursvaliddata.zone,
                editapporteursvaliddata.reconductionTacite,
                editapporteursvaliddata.conditionRemuneration,
                editapporteursvaliddata.derogatoire,
                editapporteursvaliddata.commentaire,
                editapporteursvaliddata.kbi,
                editapporteursvaliddata.assujetti,
                editapporteursvaliddata.cniDirigeant,
                editapporteursvaliddata.sensibiliteFonction,
                editapporteursvaliddata.ppeHautRisques,
                editapporteursvaliddata.sensibiliteMetier,
                editapporteursvaliddata.sensibiliteGeographique,
                editapporteursvaliddata.isValide,
                editapporteursvaliddata.dateSignatureConvention,
                editapporteursvaliddata.commentairesZoneControle
            );

        });
        cy.get('[id="apporteur_affaire_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');

    });

    it('Modifier un apporteur affaires avec des données invalides', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursInvaliddata = apporteurs.invaliddata;
            cy.editSourceApporteursToAdmin(
                randomEmailApporteur1,
                apporteursInvaliddata.enseigne,
                apporteursInvaliddata.siren,
                apporteursInvaliddata.source,
                apporteursInvaliddata.responsable,
                apporteursInvaliddata.rue,
                apporteursInvaliddata.codePostale,
                apporteursInvaliddata.pays,
                apporteursInvaliddata.ville,
                apporteursInvaliddata.iban,
                apporteursInvaliddata.interlocuteur,
                apporteursInvaliddata.type,
                apporteursInvaliddata.telephone,
                apporteursInvaliddata.email,
                apporteursInvaliddata.activitePrincipale,
                apporteursInvaliddata.siteWeb,
                apporteursInvaliddata.typeCommission,
                apporteursInvaliddata.valeurCommission,
                apporteursInvaliddata.zone,
                apporteursInvaliddata.reconductionTacite,
                apporteursInvaliddata.conditionRemuneration,
                apporteursInvaliddata.derogatoire,
                apporteursInvaliddata.commentaire,
                apporteursInvaliddata.kbi,
                apporteursInvaliddata.assujetti,
                apporteursInvaliddata.cniDirigeant,
                apporteursInvaliddata.sensibiliteFonction,
                apporteursInvaliddata.ppeHautRisques,
                apporteursInvaliddata.sensibiliteMetier,
                apporteursInvaliddata.sensibiliteGeographique,
                apporteursInvaliddata.isValide,
                apporteursInvaliddata.dateSignatureConvention,
                apporteursInvaliddata.commentairesZoneControle
            );
            cy.get('[id="apporteur_affaire_save"]').click();

            cy.contains("Le numéro SIREN doit contenir exactement 9 chiffres.").should('be.visible');
            cy.contains("Cette valeur n'est pas une adresse email valide.").should('be.visible');
            cy.contains("Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).").should('be.visible');
            cy.contains("Le code postal doit contenir 5 entier exactement.").should('be.visible');
            cy.contains("L’IBAN doit contenir entre 15 et 34 caractères.").should('be.visible');
            cy.contains("La valeur de la commission doit être un nombre.").should('be.visible');
            cy.contains("Veuillez saisir un nombre.").should('be.visible');
            cy.contains("La mise à jour a été effectuée avec succès").should('not.be.exist');
        });

    });
    it('Modifier un apporteur affaires avec des données vide', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursInvaliddata = apporteurs.emptydata;

            cy.editSourceApporteursToAdmin(
                randomEmailApporteur1,
                apporteursInvaliddata.enseigne,
                apporteursInvaliddata.siren,
                apporteursInvaliddata.source,
                apporteursInvaliddata.responsable,
                apporteursInvaliddata.rue,
                apporteursInvaliddata.codePostale,
                apporteursInvaliddata.pays,
                apporteursInvaliddata.ville,
                apporteursInvaliddata.iban,
                apporteursInvaliddata.interlocuteur,
                apporteursInvaliddata.type,
                apporteursInvaliddata.telephone,
                apporteursInvaliddata.email,
                apporteursInvaliddata.activitePrincipale,
                apporteursInvaliddata.siteWeb,
                apporteursInvaliddata.typeCommission,
                apporteursInvaliddata.valeurCommission,
                apporteursInvaliddata.zone,
                apporteursInvaliddata.reconductionTacite,
                apporteursInvaliddata.conditionRemuneration,
                apporteursInvaliddata.derogatoire,
                apporteursInvaliddata.commentaire,
                apporteursInvaliddata.kbi,
                apporteursInvaliddata.assujetti,
                apporteursInvaliddata.cniDirigeant,
                apporteursInvaliddata.sensibiliteFonction,
                apporteursInvaliddata.ppeHautRisques,
                apporteursInvaliddata.sensibiliteMetier,
                apporteursInvaliddata.sensibiliteGeographique,
                apporteursInvaliddata.isValide,
                apporteursInvaliddata.dateSignatureConvention,
                apporteursInvaliddata.commentairesZoneControle

            );
            cy.get('[id="apporteur_affaire_save"]').click();

            cy.contains("Entrez lʼenseigne").should('be.visible');
            cy.contains("Entrez le SIREN").should('be.visible');
            cy.contains("Entrez le nom de rue").should('be.visible');
            cy.contains("Entrez le code postal").should('be.visible');
            cy.contains("Entrez la ville").should('be.visible');
            cy.contains("Entrez l'IBAN").should('be.visible');
            cy.contains("Entrez lʼadresse email").should('be.visible');
            cy.contains("Choisissez une option.").should('be.visible');
            cy.contains("La mise à jour a été effectuée avec succès").should('not.be.exist');
        });

    });


});
