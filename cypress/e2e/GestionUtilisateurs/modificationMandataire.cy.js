import { generateRandomEmail ,generateRandomName } from '../../support/generateEmail';

describe('Modifier Mandataire', () => {
  let randomEmail = '';
  let randomNameMandataire = '';

  beforeEach(() => {
    // cy.fixture('user').then((user) => {
    //   const validUser = user.validdata;
    //   cy.login(validUser.email, validUser.password);
    // });
    cy.visit('/crm/utilisateurs');
  });

  it('Modifier un mandataire avec des données valides', () => {
    cy.fixture('mandataire').then((mandataire) => {
      const validdata = mandataire.validdata;
      randomEmail = generateRandomEmail('mandataire');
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

      cy.get('[id="mandataire_save"]').click();

      cy.EditMandataire(
         randomNameMandataire,
         validdata.raisonSociale,
        validdata.siren,
        validdata.prenom,
        null,
         null,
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

      cy.get('[id="mandataire_save"]').click();      
    });
  });

  it('Modifier un mandataire avec des données invalides', () => {
    cy.fixture('mandataire').then((mandataire) => {
      const invaliddata = mandataire.invaliddata;

      cy.EditMandataire(
        randomNameMandataire,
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

      cy.get('[id="mandataire_save"]').click();

      cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Le numéro SIREN doit contenir exactement 9 chiffres.').should('be.visible');
        cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
        cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
        cy.contains('Le code postal doit contenir 5 entier exactement.').should('be.visible');
        cy.contains('L’IBAN doit contenir entre 15 et 34 caractères.').should('be.visible');
        cy.contains('Le numéro ORIAS doit contenir exactement 7 chiffres.').should('be.visible');
        cy.contains('Le numéro d\'ETP doit être un nombre.').should('be.visible');
      cy.contains("La mise à jour a été effectué avec succès").should('not.exist');
    });
  });

  it('Modifier un mandataire avec un email existant', () => {
    cy.fixture('mandataire').then((mandataire) => {
      const existEmail = mandataire.existemail;

      cy.EditMandataire(
        randomNameMandataire,
        null,
        null,
        null,
        null,
        existEmail.email
        
      );

      cy.get('[id="mandataire_save"]').click();
      cy.contains('Cet email est déjà utilisé.').should('be.visible');
      cy.contains("La mise à jour a été effectué avec succès").should('not.exist');
    });
  });

  // 22-6-later it('Modifier un mandataire avec des données vides', () => {
  //   cy.fixture('mandataire').then((mandataire) => {
  //     const emptydata = mandataire.empty;

  //     cy.EditMandataire(
  //       randomNameMandataire,
  //       emptydata.raisonSociale,
  //       emptydata.siren,
  //         emptydata.prenom,
  //         emptydata.nom,
  //         emptydata.email,
  //         emptydata.statut,
  //         emptydata.emailPersonnel,
  //         emptydata.telephone,
  //         emptydata.rue,
  //         emptydata.codePostal,
  //         emptydata.ville,
  //         emptydata.pays,
  //         emptydata.iban,
  //         emptydata.ETP,
  //         emptydata.datesignature,
  //         emptydata.numeroOrias,
  //         emptydata.oriasCategory,
  //         emptydata.RCpro,
  //         emptydata.carteVisite,
  //         emptydata.renouvellementOrias,
  //         emptydata.rcProDate,
  //         emptydata.mediateurConsommation,
  //         emptydata.formationContinueDate,
  //         emptydata.associationPro


  //     );

  //     cy.get('[id="mandataire_save"]').click();

  //       cy.contains('Entrez le prénom.').should('be.visible');
  //       cy.contains('Entrez le nom.').should('be.visible');
  //       cy.contains('Entrez l\'adresse email.').should('be.visible');
  //       cy.contains('Entrez le numéro de téléphone.').should('be.visible');
  //     cy.contains("La mise à jour a été effectué avec succès").should('not.exist');
  //   });
  // });

});
