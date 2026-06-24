import { generateRandomEmail } from '../../support/generateEmail';
  describe('Modifier un administrateur', () => {
    let randomEmail = '';

    beforeEach(() => {
      // cy.fixture('user').then((user) => {
      //   const validUser = user.validdata;
      //   cy.login(validUser.email, validUser.password);
      // });
      cy.contains('Gestion Utilisateurs').click();
    });

    it("Modifier un administrateur avec des données valides", () => {
      cy.fixture('admin').then((admin) => {
        const adminvaliddata = admin.validdata;
        randomEmail = generateRandomEmail('admin');

        cy.createAdmin(
          adminvaliddata.prenom,
          adminvaliddata.nom,
          randomEmail,
          adminvaliddata.telephone,
          adminvaliddata.AdressePostale,
          adminvaliddata.formationContinue,
          adminvaliddata.carteVisite,
          adminvaliddata.numserieordinateur
        );

        cy.get('[name="administrateur[save]"]').click();

        cy.EditAdmin(
          randomEmail,
          adminvaliddata.prenom,
          adminvaliddata.nom,
          null,
          adminvaliddata.telephone,
          adminvaliddata.AdressePostale,
          adminvaliddata.formationContinue,
          adminvaliddata.carteVisite,
          adminvaliddata.numserieordinateur
        );
      });

      cy.get('[id="administrateur_save"]').click();
      cy.contains("La mise à jour a été effectué avec succès").should('be.visible');
      cy.url().should('include', '/crm/utilisateurs');
    });

    it("Modifier un administrateur avec des données invalides", () => {
      cy.fixture('admin').then((admin) => {
        const invaliddata = admin.invaliddata;

        cy.EditAdmin(
          randomEmail,
          invaliddata.prenom,
          invaliddata.nom,
          invaliddata.email,
          invaliddata.telephone,
          invaliddata.AdressePostale,
          invaliddata.formationContinue,
          invaliddata.carteVisite,
          invaliddata.numserieordinateur
        );
      });

      cy.get('[id="administrateur_save"]').click();

      cy.contains('Entrez le prénom.').should('be.visible');
      cy.contains('Entrez le nom.').should('be.visible');
      cy.contains("Cette valeur n'est pas une adresse email valide.").should('be.visible');
      cy.contains('Le numéro de téléphone doit être au format suivant').should('be.visible');
      cy.contains("L'adresse postale doit contenir 5 entier exactement.").should('be.visible');
      cy.contains("Le numéro de série de l’ordinateur doit comporter au minimum 6 caractères.").should('be.visible');
      cy.contains("La mise à jour a été effectué avec succès").should('not.exist');
    });

    it("Modifier un administrateur avec un email existant", () => {
      cy.fixture('admin').then((admin) => {
        const existemailadmin = admin.existemailadmin;

        cy.EditAdmin(
          randomEmail,
          null,
          null,
          existemailadmin.email,
        );
      });

      cy.get('[id="administrateur_save"]').click();
      cy.contains('Cet email est déjà utilisé.').should('be.visible');
      cy.contains("La mise à jour a été effectué avec succès").should('not.exist');
    });

    it("Modifier un administrateur avec des données vides", () => {
      cy.fixture('admin').then((admin) => {
        const emptydata = admin.empty;

        cy.EditAdmin(
          randomEmail,
          emptydata.prenom,
          emptydata.nom,
          emptydata.email,
          emptydata.telephone,
          emptydata.AdressePostale,
          emptydata.formationContinue,
          emptydata.carteVisite,
          emptydata.numserieordinateur
        );
      });

      cy.get('[name="administrateur[save]"]').click();
      cy.contains('Entrez le prénom.').should('be.visible');
      cy.contains('Entrez le nom.').should('be.visible');
      cy.contains("Entrez l'adresse email.").should('be.visible');
      cy.contains('Entrez le numéro de téléphone.').should('be.visible');
      cy.contains("Entrez l'adresse postale .").should('be.visible');
      cy.contains("La mise à jour a été effectué avec succès").should('not.exist');
    });

    it("Modifier le statut de l'administrateur à inactif", () => {
      cy.fixture('admin').then(() => {
        cy.EditAdmin(randomEmail);
        cy.get('select[id=administrateur_status]').select('Inactif');
      });

      cy.get('[name="administrateur[save]"]').click();
      cy.contains("La mise à jour a été effectué avec succès").should('be.visible');
      cy.url().should('include', '/crm/utilisateurs');
    });
  });

