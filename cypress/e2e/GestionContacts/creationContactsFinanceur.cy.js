import { generateRandomEmail } from '../../support/generateEmail';
describe('Test création Contact financeur', () => {
  let financeurvaliddata = '';
  let randomEmail = '';
  //22-6-later it('Créer un financeur avec des données valides', () => {
  //   cy.fixture('financeur').then((financeur) => {
  //     const contactFinanceurvaliddata = financeur.contactfinaceurValidData;
  //     financeurvaliddata = financeur.validdata;
  //     randomEmail = generateRandomEmail('ContactFinanceur');

  //     cy.createContactFinanceur(
  //       financeurvaliddata.libelle,
  //       contactFinanceurvaliddata.nom,
  //       contactFinanceurvaliddata.prenom,
  //       randomEmail,
  //       contactFinanceurvaliddata.fonction,
  //       contactFinanceurvaliddata.telephone,
  //       contactFinanceurvaliddata.zoneGéographique,
  //       contactFinanceurvaliddata.pourcentageRemunération,
  //       contactFinanceurvaliddata.plafond,
  //       contactFinanceurvaliddata.commentaire,
  //     );
  //   });
  //   cy.get('[id="contact_financeur_save"]').click();
  //   cy.contains("L'ajout a été effectué avec succès").should('be.visible');
  // });
  it('Créer un financeur avec des données invalides', () => {
    cy.fixture('financeur').then((financeur) => {
      const contactfinaceurInvalidData = financeur.contactfinaceurInvalidData;

      cy.createContactFinanceur(
        financeurvaliddata.libelle,
        contactfinaceurInvalidData.nom,
        contactfinaceurInvalidData.prenom,
        contactfinaceurInvalidData.email,
        contactfinaceurInvalidData.fonction,
        contactfinaceurInvalidData.telephone,
        contactfinaceurInvalidData.zoneGéographique,
        contactfinaceurInvalidData.pourcentageRemunération,
        contactfinaceurInvalidData.plafond,
        contactfinaceurInvalidData.commentaire,
      );
    });

    cy.get('[id="contact_financeur_save"]').click();
    cy.contains('Entrez le prénom.').should('be.visible');
    cy.contains('Entrez le nom.').should('be.visible');
    cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
    cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
    cy.contains('Veuillez saisir un nombre.').should('be.visible');

  });
  it('Créer un financeur avec un email exist déjà', () => {
    cy.fixture('financeur').then((financeur) => {
      const contactFinanceurvaliddata = financeur.contactfinaceurValidData;

      cy.createContactFinanceur(
        financeurvaliddata.libelle,
        contactFinanceurvaliddata.nom,
        contactFinanceurvaliddata.prenom,
        randomEmail,
        contactFinanceurvaliddata.fonction,
        contactFinanceurvaliddata.telephone,
        contactFinanceurvaliddata.zoneGéographique,
        contactFinanceurvaliddata.pourcentageRemunération,
        contactFinanceurvaliddata.plafond,
        contactFinanceurvaliddata.commentaire,
      );
    });
    cy.get('[id="contact_financeur_save"]').click();
    cy.contains("L'ajout a été effectué avec succès").should('be.visible');
  });
  it('Créer un financeur avec des données vides', () => {
     cy.get('a[href*="/crm/financeur"]').first().click({force: true });
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(financeurvaliddata.libelle);
    cy.get('table tbody tr').first().within(() => {
      cy.get('a[href*="/crm/financeur/"][href$="/modifier"]').invoke('removeAttr', 'target').click({ force: true });
    });
    cy.get('a[href*="/crm/financeur/"][href$="/contact-financeur/ajouter"]').invoke('removeAttr', 'target').click({ force: true });
    cy.get('[id="contact_financeur_save"]').click();
    cy.contains('Entrez le prénom.').should('be.visible');
    cy.contains('Entrez le nom.').should('be.visible');
    cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
  });
});
