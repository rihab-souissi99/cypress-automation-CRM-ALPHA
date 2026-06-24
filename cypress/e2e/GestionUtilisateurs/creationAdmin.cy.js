import { generateRandomEmail } from '../../support/generateEmail';
describe('Test création Administrateur', () => {
  // beforeEach(() => {
  //   cy.fixture('user').then((user) => {
  //     const validUser = user.validdata;
  //     cy.login(validUser.email, validUser.password);
  //   });
  // });

  it('Créer un administrateur avec des données valides', () => {
    cy.fixture('admin').then((admin) => {
      const adminvaliddata = admin.validdata;
      const randomEmail = generateRandomEmail('admin');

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
    });

    cy.get('[name="administrateur[save]"]').click(); 
    cy.contains("L'ajout a été effectué avec succès").should('be.visible');
  });

  it('Créer un administrateur avec des données invalides', () => {
    cy.fixture('admin').then((admin) => {
      const admininvaliddata = admin.invaliddata;
      cy.createAdmin(
        admininvaliddata.prenom,
        admininvaliddata.nom,
        admininvaliddata.email,
        admininvaliddata.telephone,
        admininvaliddata.AdressePostale,
        admininvaliddata.formationContinue,
        admininvaliddata.carteVisite,
        admininvaliddata.numserieordinateur
      );
    });
    cy.get('[name="administrateur[save]"]').click();
    cy.contains('Entrez le prénom.').should('be.visible');
    cy.contains('Entrez le nom.').should('be.visible');
    cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
    cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
    cy.contains('L\'adresse postale doit contenir 5 entier exactement.').should('be.visible');
    cy.contains('Le numéro de série de l’ordinateur doit comporter au minimum 6 caractères.').should('be.visible');
    cy.contains('L\'administrateur a été crée avec succès.').should('be.not.exist');
    cy.url().should('include', '/crm/administrateur/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de administrateur ');
  });

  it('Créer un administrateur avec un email existant', () => {
    cy.fixture('admin').then((admin) => {
      const existemailadmin = admin.existemailadmin;
      cy.createAdmin(
        existemailadmin.prenom,
        existemailadmin.nom,
        existemailadmin.email,
        existemailadmin.telephone,
        existemailadmin.AdressePostale,
        existemailadmin.formationContinue,
        existemailadmin.carteVisite,
        existemailadmin.numserieordinateur
      );
    });
    cy.get('[name="administrateur[save]"]').click();
    cy.contains('Cet email est déjà utilisé.').should('be.visible');
    cy.contains('L\'administrateur a été crée avec succès.').should('be.not.exist');
    cy.url().should('include', '/crm/administrateur/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de administrateur ');
  });

  it('Créer un administrateur avec des champs vides', () => {
    cy.contains('Gestion Utilisateurs').click();
    cy.contains('Ajouter un administrateur').click();
    cy.get('[name="administrateur[save]"]').click();
    cy.contains('Entrez le prénom.').should('be.visible');
    cy.contains('Entrez le nom.').should('be.visible');
    cy.contains('Entrez l\'adresse email.').should('be.visible');
    cy.contains('Entrez le numéro de téléphone.').should('be.visible');
    cy.contains('Entrez l\'adresse postale .').should('be.visible');
    cy.contains('L\'administrateur a été crée avec succès.').should('be.not.exist');
    cy.url().should('include', '/crm/administrateur/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de administrateur ');
  });

  it('Créer un administrateur inactif', () => {
    cy.fixture('admin').then((admin) => {
      const inactiveAdmin = admin.inactiveadmin;
      const randomEmail = generateRandomEmail('Inactiveadmin');
      cy.createAdmin(
        inactiveAdmin.prenom,
        inactiveAdmin.nom,
        randomEmail,
        inactiveAdmin.telephone,
        inactiveAdmin.AdressePostale,
        inactiveAdmin.formationContinue,
        inactiveAdmin.carteVisite,
        inactiveAdmin.numserieordinateur
      );
    });
    cy.get('select[id=administrateur_status]').select('Inactif');
    cy.get('[name="administrateur[save]"]').click();
    cy.contains("L'ajout a été effectué avec succès").should('be.visible');
    cy.url().should('include', '/crm/utilisateurs', 'vérifier l\'url : l\'utilisateur rediriger vers l\'interface de liste des Gestion Utilisateurs ');
  });

  it('Retour à la liste des utilisateurs sans enregistrer le compte administrateur', () => {
    cy.fixture('admin').then((admin) => {
      const adminvaliddata = admin.validdata;
      cy.createAdmin(
        adminvaliddata.prenom,
        adminvaliddata.nom,
        adminvaliddata.email,
        adminvaliddata.telephone,
        adminvaliddata.AdressePostale,
        adminvaliddata.formationContinue,
        adminvaliddata.carteVisite,
        adminvaliddata.numserieordinateur
      );
    });
    cy.contains('Retour').click();
    cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
    cy.url().should('include', '/crm/utilisateurs', 'vérifier l\'url : l\'utilisateur rediriger vers l\'interface de liste des Gestion Utilisateurs ');
  });
});
