import { generateRandomEmail } from '../../support/generateEmail';
describe('Test création apporteur d\'affaires', () => {
    let randomEmailApporteur = '';
    it('Créer un apporteur affaires source mandatataire avec des données valides', () => {

        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursvaliddata = apporteurs.validdata;
            const source = ["Mandataires"]
            randomEmailApporteur = generateRandomEmail('ApporteurAffaire');
            cy.createApporteurstypeMandataire(
                apporteursvaliddata.enseigne,
                apporteursvaliddata.siren,
                source,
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
            cy.contains("L'ajout a été effectué avec succès").should('be.visible');
        });

    });
    it('Créer un apporteur affaires source admin  avec des données valides', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursvaliddata = apporteurs.validdata;
            const source = ["MS-Fi"]
            randomEmailApporteur = generateRandomEmail('ApporteurAffaire');
            cy.createApporteurstypeMSFI(
                apporteursvaliddata.enseigne,
                apporteursvaliddata.siren,
                source,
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
            cy.contains("L'ajout a été effectué avec succès").should('be.visible');
        });
    });
    it('Créer un apporteur affaires avec des données invalides', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursInvaliddata = apporteurs.invaliddata;
             const source = ["Mandataires"]

            cy.createApporteurstypeMandataire(
                apporteursInvaliddata.enseigne,
                apporteursInvaliddata.siren,
                  source,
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
            cy.contains("L'ajout a été effectué avec succès").should('not.be.exist');
        });

    });
    it('Créer un apporteur affaires avec existing email', () => {
        cy.fixture('apporteurs').then((apporteurs) => {
            const apporteursvaliddata = apporteurs.validdatatypeEntreprise;
            const source = ["Mandataires"]
            cy.createApporteurstypeMandataire(
                apporteursvaliddata.enseigne,
                apporteursvaliddata.siren,
                source,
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
            cy.contains("Cet email est déjà utilisé").should('be.visible');
            cy.contains("L'ajout a été effectué avec succès").should('not.be.exist');
        });

    });
    it('Créer un apporteur affaires avec des données vide ', () => {
        cy.get('a[href*="/crm/apporteur-affaire"]').click({ force: true });
        cy.get('a[href*="/crm/apporteur-affaire/ajouter"]').click({ force: true });
        cy.get('[id="apporteur_affaire_save"]').click();
        cy.contains("Entrez lʼenseigne").should('be.visible');
        cy.contains("Entrez le SIREN").should('be.visible');
        cy.contains("Entrez le nom de rue").should('be.visible');
        cy.contains("Entrez le code postal").should('be.visible');
        cy.contains("Entrez la ville").should('be.visible');
        cy.contains("Entrez l'IBAN").should('be.visible');
        cy.contains("Entrez lʼadresse email").should('be.visible');
        cy.contains("Choisissez une option.").should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('not.be.exist');
    });
});

