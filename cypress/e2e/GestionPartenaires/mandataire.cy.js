

import { generateRandomEmail } from '../../support/generateEmail';

    let mandataireEmail;

describe('Mandataire : Gestion partenaires', () => {
  beforeEach(() => {
    cy.readFile('cypress/fixtures/emails.json').then((emails) => {
      mandataireEmail = emails.mandataireEmail;
      cy.login(mandataireEmail, 'Admin123@');
    });
  });
  describe('Test création des partenaires', () => {

    let RandomEmail = '';
    let fonctions = '';
    let financeurName = '';
    it('Créer un partenaire avec fonction agent financeur', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.partenaireValid;
            RandomEmail = generateRandomEmail('Partenaire');

            cy.fixture('financeur').then((financeur) => {
                financeurName = financeur.validdata;

                cy.createPartenaireWithAgentFinanceur(
                    partenaireValid.prenom,
                    partenaireValid.nom,
                    RandomEmail,
                    partenaireValid.statut,
                    partenaireValid.telephone,
                    partenaireValid.fonction,
                    financeurName.libelle,
                );
            });
        });

        cy.get('[id="partenaire_save"]').click();
        cy.contains("L'ajout a été effectué avec succès").should('be.visible');
    });
    it('Créer un partenaire avec une autre fonction', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.partenaireValid;
            RandomEmail = generateRandomEmail('Partenaire');
            cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
                fonctions = data.fonctions;

                cy.createPartenaire(
                    partenaireValid.prenom,
                    partenaireValid.nom,
                    RandomEmail,
                    partenaireValid.statut,
                    partenaireValid.telephone,
                    fonctions
                );
            });

            cy.get('[id="partenaire_save"]').click();
            cy.contains("L'ajout a été effectué avec succès").should('be.visible');
        });
    });
    it('Créer un partenaire avec email existe déjà', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.partenaireValid;

            cy.createPartenaire(
                partenaireValid.prenom,
                partenaireValid.nom,
                RandomEmail,
                partenaireValid.statut,
                partenaireValid.telephone,
                fonctions
            );
        });

        cy.get('[id="partenaire_save"]').click();
        cy.contains('Cet email est déjà utilisé.').should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/partenaires/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout du partenaire');
    });
    it('Créer un partenaire avec des données vides', () => {
         cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
      cy.get('a[href*="/crm/partenaires/ajouter"]').first().click({ force: true });
        cy.get('[id="partenaire_save"]').click();
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Entrez l\'adresse email.').should('be.visible');
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Choisissez une fonction').should('be.visible');
         cy.contains("Entrez le numéro de téléphone.").should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/partenaires/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout du partenaire');
    });
    it('Créer un partenaire sans choisir un financeur', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.partenaireValid;
            RandomEmail = generateRandomEmail('Partenaire');
            cy.createPartenaireWithAgentFinanceur(
                partenaireValid.prenom,
                partenaireValid.nom,
                RandomEmail,
                partenaireValid.statut,
                partenaireValid.telephone,
                partenaireValid.fonction,
                null,
            );

            cy.get('[id="partenaire_save"]').click();
            cy.contains('Choisissez un financeur').should('be.visible');
            cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
            cy.url().should('include', '/crm/partenaires/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout du partenaire');
        });
    });
});
require('./modificationPartenaire.cy.js');
require('./suppressionPartenaire.cy.js');
require('./dataTable.cy.js');
});