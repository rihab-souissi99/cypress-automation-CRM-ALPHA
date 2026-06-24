import { generateRandomEmail } from '../../support/generateEmail';
import { generateRandomName } from '../../support/generateEmail';


describe('Générer deux comptes admin et mandataire', () => {
  let admin = null;
  let mandataire = null;
  let validresetpassword = null;
  let randomNameMandat ="";
 let randomNameAdmin ="";
  it('Créer les comptes administrateur et mandataire', () => {
    cy.fixture('user').then((user) => {
      admin = user.admin;
      mandataire = user.mandataire;
      validresetpassword = user.validdataresetpasswod;

      const randomEmailAdmin = generateRandomEmail('administrateur');
      const randomEmailMandataire = generateRandomEmail('mandataire');
       randomNameMandat = generateRandomName('mandataire');
      randomNameAdmin = generateRandomName('admin');
       cy.writeFile(
          'cypress/fixtures/temporaire.json',
          {
            mandataireName: randomNameMandat,
            adminName: randomNameAdmin
          },
          { timeout: 30000 }
        );
      cy.writeFile('cypress/fixtures/emails.json', {
        mandataireEmail: randomEmailMandataire,
        adminEmail: randomEmailAdmin
      });

      cy.createAdmin(
        randomNameAdmin,
        admin.prenom,
        randomEmailAdmin,
        admin.telephone,
        admin.AdressePostale,
        admin.formationContinue,
        admin.carteVisite,
        admin.numserieordinateur
      );
      cy.get('[name="administrateur[save]"]').click();

      cy.createMandataire(
        mandataire.raisonSociale,
        mandataire.siren,
        randomNameMandat,
        mandataire.prenom,
        randomEmailMandataire,
        mandataire.statut,
        mandataire.emailPersonnel,
        mandataire.telephone,
        mandataire.rue,
        mandataire.codePostal,
        mandataire.ville,
        mandataire.pays,
        mandataire.iban,
        mandataire.ETP,
        mandataire.datesignature,
        mandataire.numeroOrias,
        mandataire.oriasCategory,
        mandataire.RCpro,
        mandataire.carteVisite,
        mandataire.renouvellementOrias,
        mandataire.rcProDate,
        mandataire.mediateurConsommation,
        mandataire.formationContinueDate,
        mandataire.associationPro
      );
      cy.get('[id="mandataire_save"]').click();

      cy.wait(2000);
      cy.logout();

      cy.resetpassword(randomEmailAdmin, validresetpassword.newpassword, validresetpassword.confirmpassword);
      cy.login(randomEmailAdmin, validresetpassword.confirmpassword);
      cy.wait(2000);
      cy.logout();

      cy.resetpassword(randomEmailMandataire, validresetpassword.newpassword, validresetpassword.confirmpassword);
      cy.login(randomEmailMandataire, validresetpassword.confirmpassword);
    });
  });
});