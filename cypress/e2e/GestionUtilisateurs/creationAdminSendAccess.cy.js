import { generateRandomEmail } from '../../support/generateEmail';

describe('Test create Admin and send access', () => {
  beforeEach(() => {
    cy.contains('Gestion Utilisateurs').click();
    cy.contains('Ajouter un administrateur').click();
  });

  it('Create and Send access Admin with valid data', () => {
    cy.fixture('admin').then((admin) => {
      const adminValidData = admin.validdata;
      const randomEmail = generateRandomEmail('admin');

      cy.createAdmin_SendAccess(
        adminValidData.prenom,
        adminValidData.nom,
        randomEmail,
        adminValidData.telephone,
        adminValidData.AdressePostale,
        adminValidData.formationContinue,
        adminValidData.carteVisite,
        adminValidData.numserieordinateur
      );
      cy.get('[id="administrateur_saveAndSend"]').click();

      cy.contains("L'ajout a été effectué avec succès").should('be.visible');
      cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('be.visible');
      cy.url().should('include', '/crm/utilisateurs');

      cy.origin('https://mailer.xperwebplus.fr', { args: { email: randomEmail } }, ({ email }) => {
        cy.visit('/');
        cy.contains('MS FINANCEMENT - Informations de connexion').last().click();
        cy.contains(email).should('exist').then(() => {
          cy.log("L'e-mail d'accès a bien été envoyé à l'administrateur créé.");
        });
      });
    });
  });

  it('Create and Send access Admin with invalid data', () => {
    cy.fixture('admin').then((admin) => {
      const adminInvalidData = admin.invaliddata;

      cy.createAdmin_SendAccess(
        adminInvalidData.prenom,
        adminInvalidData.nom,
        adminInvalidData.email,
        adminInvalidData.telephone,
        adminInvalidData.AdressePostale,
        adminInvalidData.formationContinue,
        adminInvalidData.carteVisite,
        adminInvalidData.numserieordinateur
      );
    });
    cy.get('[id="administrateur_saveAndSend"]').click();

    cy.contains('Entrez le prénom.').should('be.visible');
    cy.contains('Entrez le nom.').should('be.visible');
    cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
    cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
    cy.contains('L\'adresse postale doit contenir 5 entier exactement.').should('be.visible');
    cy.contains('Le numéro de série de l’ordinateur doit comporter au minimum 6 caractères.').should('be.visible');

    cy.contains("L'ajout a été effectué avec succès").should('not.exist');
    cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('not.exist');

    cy.url().should('include', '/crm/administrateur/ajouter');
  });

  it('Create and Send access Admin with existing email', () => {
    cy.fixture('admin').then((admin) => {
      const existEmailAdmin = admin.existemailadmin;

      cy.createAdmin_SendAccess(
        existEmailAdmin.prenom,
        existEmailAdmin.nom,
        existEmailAdmin.email,
        existEmailAdmin.telephone,
        existEmailAdmin.AdressePostale,
        existEmailAdmin.formationContinue,
        existEmailAdmin.carteVisite,
        existEmailAdmin.numserieordinateur
      );
    });
    cy.get('[id="administrateur_saveAndSend"]').click();

    cy.contains('Cet email est déjà utilisé.').should('be.visible');

    cy.contains("L'ajout a été effectué avec succès").should('not.exist');
    cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('not.exist');

    cy.url().should('include', '/crm/administrateur/ajouter');
  });

  it('Create and Send access Admin with empty data', () => {
    cy.get('[id="administrateur_saveAndSend"]').click();

    cy.contains('Entrez le prénom.').should('be.visible');
    cy.contains('Entrez le nom.').should('be.visible');
    cy.contains('Entrez l\'adresse email.').should('be.visible');
    cy.contains('Entrez le numéro de téléphone.').should('be.visible');
    cy.contains('Entrez l\'adresse postale .').should('be.visible');

    cy.contains("L'ajout a été effectué avec succès").should('not.exist');
    cy.contains("L'envoi des informations de connexion par e-mail a été effectué avec succès").should('not.exist');

    cy.url().should('include', '/crm/administrateur/ajouter');
  });

});
