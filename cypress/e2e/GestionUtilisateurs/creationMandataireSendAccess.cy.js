import { generateRandomEmail ,generateRandomName } from '../../support/generateEmail';
describe('Test création Mandataire et envoi accès', () => {
       let randomNameMandataire = '';
    // beforeEach(() => {
    //     cy.fixture('user').then((user) => {
    //         const validUser = user.validdata;
    //         cy.login(validUser.email, validUser.password);
    //     });
    // });
    it('Créer et envoyer accès Mandataire avec données valides', () => {
        cy.fixture('mandataire').then((mandataire) => {
            const validdata = mandataire.validdata;
            const randomEmail = generateRandomEmail('mandataire');
                 randomNameMandataire = generateRandomName('mandataire');
            cy.createMandataire(
               validdata.raisonSociale,
                validdata.siren,
                validdata.prenom,
               randomNameMandataire,
                randomEmail,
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
  
        cy.get('[id="mandataire_saveAndSend"]').click();
        cy.contains("L'ajout a été effectué avec succès").should('be.visible');

        cy.origin('https://mailer.xperwebplus.fr', { args: { email:randomEmail } }, ({ email }) => {
            cy.visit('/');
            cy.contains('MS FINANCEMENT - Informations de connexion').last().click();
            cy.contains(email).should('exist').then(() => {
                cy.log("L'e-mail d'accès a bien été envoyé au mandataire créé.");
            });
        });
    });
    });
    it('Créer et envoyer accès Mandataire avec données invalides', () => {
        cy.fixture('mandataire').then((mandataire) => {
            const invaliddata = mandataire.invaliddata;
            cy.createMandataire(
                 invaliddata.raisonSociale,
                invaliddata.siren,
                invaliddata.prenom,
                invaliddata.nom,
                invaliddata.email,
                invaliddata.statut,
                invaliddata.emailPersonnel,
                invaliddata.telephone,
                invaliddata.rue,
                invaliddata.codePostal,
                invaliddata.ville,
                invaliddata.pays,
                invaliddata.iban,
                invaliddata.ETP,
                invaliddata.datesignature,
                invaliddata.numeroOrias,
                invaliddata.oriasCategory,
                invaliddata.RCpro,
                invaliddata.carteVisite,
                invaliddata.renouvellementOrias,
                invaliddata.rcProDate,
                invaliddata.mediateurConsommation,
                invaliddata.formationContinueDate,
                invaliddata.associationPro
            );
        });
        cy.get('[id="mandataire_saveAndSend"]').click();
     cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Le numéro SIREN doit contenir exactement 9 chiffres.').should('be.visible');
        cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
        cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
        cy.contains('Le code postal doit contenir 5 entier exactement.').should('be.visible');
        cy.contains('L’IBAN doit contenir entre 15 et 34 caractères.').should('be.visible');
        cy.contains('Le numéro ORIAS doit contenir exactement 7 chiffres.').should('be.visible');
        cy.contains('Le numéro d\'ETP doit être un nombre.').should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/mandataire/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de mandataire ');

    });
    // 22-6-later it('Créer et envoyer accès Mandataire avec email existant', () => {
    //     cy.fixture('mandataire').then((mandataire) => {
    //         const validdata = mandataire.validdata;
    //         cy.createMandataire(
    //              validdata.raisonSociale,
    //             validdata.siren,
    //             validdata.prenom,
    //             randomNameMandataire,
    //             validdata.email,
    //             validdata.statut,
    //             validdata.emailPersonnel,
    //             validdata.telephone,
    //             validdata.rue,
    //             validdata.codePostal,
    //             validdata.ville,
    //             validdata.pays,
    //             validdata.iban,
    //             validdata.ETP,
    //             validdata.datesignature,
    //             validdata.numeroOrias,
    //             validdata.oriasCategory,
    //             validdata.RCpro,
    //             validdata.carteVisite,
    //             validdata.renouvellementOrias,
    //             validdata.rcProDate,
    //             validdata.mediateurConsommation,
    //             validdata.formationContinueDate,
    //             validdata.associationPro
    //         );
    //     });
    //     cy.get('[id="mandataire_saveAndSend"]').click();
    //     cy.contains('Cet email est déjà utilisé.').should('be.visible');
    //     cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
    //     cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('be.not.exist');
    //     cy.url().should('include', '/crm/mandataire/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de mandataire ');
    // });
    it('Créer et envoyer accès Mandataire avec données vides', () => {
        cy.contains('Gestion Utilisateurs').click();
        cy.contains('Ajouter un mandataire').click();
        cy.get('[id="mandataire_saveAndSend"]').click();
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Entrez l\'adresse email.').should('be.visible');
        cy.contains('Entrez le numéro de téléphone.').should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/mandataire/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de mandataire ');

    });
});
