import { generateRandomEmail, generateRandomName } from '../../support/generateEmail';

describe('Test Attribution Responsable au client', () => {
  let randomEmailMandataire1 = '';
  let randomEmailMandataire2 = '';
  let mandataire1FullName = '';
  let mandataire2FullName = '';
  let randomEmailClient = '';

  it('AttributionResponsable', () => {
    cy.fixture('mandataire').then((mandataire) => {
      const validdata = mandataire.validdata;

      const nomMandataire1 = generateRandomName('Nom1');
      randomEmailMandataire1 = generateRandomEmail('mandataire1');
      mandataire1FullName = `${nomMandataire1}`;

      cy.createMandataire(
        validdata.raisonSociale,
        validdata.siren,
        validdata.prenom,
        nomMandataire1,
        randomEmailMandataire1,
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

      const nomMandataire2 = generateRandomName('Nom2');
      randomEmailMandataire2 = generateRandomEmail('mandataire2');
      mandataire2FullName = `${nomMandataire2}`;

      cy.createMandataire(
        validdata.raisonSociale,
        validdata.siren,
        validdata.prenom,
        nomMandataire2,
        randomEmailMandataire2,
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

    cy.fixture('client').then((client) => {
      const clientvaliddata = client.validdata;
      randomEmailClient = generateRandomEmail('client');

      cy.createClient(
        clientvaliddata.nom,
        clientvaliddata.prenom,
        randomEmailClient,
        clientvaliddata.statut,
        clientvaliddata.telephone,
        clientvaliddata.source,
        clientvaliddata.commentaire,
        mandataire1FullName,
        clientvaliddata.dateNaissance,
        clientvaliddata.lieuNaissance,
        clientvaliddata.nationalite,
        clientvaliddata.rue,
        clientvaliddata.codePostale,
        clientvaliddata.ville,
        clientvaliddata.pays,
        clientvaliddata.etatCivile,
        clientvaliddata.residencePrincipale,
      );

      cy.get('[id="client_save"]').click();
      cy.contains("L'ajout a été effectué avec succès").should('be.visible');
      cy.wait(2000);
      cy.logout();
      cy.fixture('user').then((user) => {
        const validresetpassword = user.validdataresetpasswod;
        cy.resetpassword(randomEmailMandataire1, validresetpassword.newpassword, validresetpassword.confirmpassword);
        cy.login(randomEmailMandataire1, validresetpassword.confirmpassword);
      });
      cy.get('a[href*="/crm/clients"]').first().click({ force: true });
      cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(randomEmailClient);
      cy.get('table tbody tr').first().within(() => {
        cy.contains(randomEmailClient).should('be.visible');
        cy.log(`Le client avec l'email ${randomEmailClient} a été affecté à Mandataire 1`);
      });

      cy.origin('https://mailer.xperwebplus.fr', { args: { nom: clientvaliddata.nom, prenom: clientvaliddata.prenom } }, ({ nom, prenom }) => {
        cy.visit('/');
        cy.contains('MS FINANCEMENT - Attribution responsable client').last().click();
        cy.contains(nom).should('exist');
        cy.contains(prenom).should('exist');
        cy.log("L'e-mail d'accès a bien été envoyé au mandataire 1 créé.");
      });

      cy.visit('/');
      cy.wait(1000);
      cy.logout();
      cy.fixture('user').then((user) => {
        const validresetpassword = user.validdataresetpasswod;
        cy.resetpassword(randomEmailMandataire2, validresetpassword.newpassword, validresetpassword.confirmpassword);
        cy.login(randomEmailMandataire2, validresetpassword.confirmpassword);
      });

      cy.get('a[href*="/crm/clients"]').first().click();
      cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(randomEmailClient);
      cy.get('table tbody tr').first().within(() => {
        cy.contains(randomEmailClient).should('not.be.exist');
        cy.log(`Le client avec l'email ${randomEmailClient} n'a pas été affecté à Mandataire 2`);
      });
    });
  });


  it('vérfication l\'affichage de responsable supprimé dans la lise déroulante ', () => {

    cy.get('a[href*="/crm/utilisateurs"]').first().click();
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataire1FullName);
    cy.get('table tbody', { timeout: 10000 }).then(($tbody) => {
      const rows = $tbody.find('tr');

      if (rows.length === 0 || $tbody.text().includes("Aucune entrée correspondante trouvée")) {
        cy.log(`Utilisateur avec l'email ${mandataire1FullName} non trouvé`);
        return;
      }
      cy.wrap(rows.first()).within(() => {
        cy.get('i.delete').click({ force: true });
      });
      cy.contains('button', 'Confirmer').should('be.visible').click();
      cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataire1FullName);
      cy.get('table tbody', { timeout: 10000 }).then(($newTbody) => {
        const newRows = $newTbody.find('tr');

        if (newRows.length === 0 || $newTbody.text().includes("Aucune entrée correspondante trouvée")) {
          cy.log(`Utilisateur avec l'email ${mandataire1FullName} a été supprimé avec succès`);
        } else {
          cy.log(`Utilisateur avec l'email ${mandataire1FullName} n'a pas été supprimé`);
        }
      });
    });

    cy.get('a[href*="/crm/clients"]').first().click({ force: true });
    cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataire1FullName);
    cy.get('table tbody tr').first().within(() => {
      cy.contains('td', mandataire1FullName)
        .parent()
        .find('span.bg-label-danger')
        .should('be.visible');
      cy.log(`le responsable ${mandataire1FullName} est supprimer`)
    });



  });
});






