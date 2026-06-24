import { generateRandomEmail } from '../../support/generateEmail';
describe('Suppression d\'un client ', () => {

  // beforeEach(() => {
  //     cy.fixture('user').then((user) => {
  //         const validUser = user.validdata;
  //         cy.login(validUser.email, validUser.password);
  //     });
  // });
  it('Supprimer client a partir de page liste', () => {
    cy.get('a[href*="/crm/clients"]').first().click({force: true });
    cy.fixture('client').then((client) => {
      const clientvaliddata = client.validdata;
      const randomEmail = generateRandomEmail('client');

      cy.createClient(
       clientvaliddata.nom,
        clientvaliddata.prenom,
        randomEmail,
        clientvaliddata.statut,
        clientvaliddata.telephone,
        clientvaliddata.source,
        clientvaliddata.commentaire,
        clientvaliddata.responsable,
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
      cy.DeletedClientFromList(
        randomEmail,
      );
       cy.contains("La suppression a été effectuée avec succès").should('be.visible');
    });

  });
  //  it('Supprimer client a partir de page détails', () => {
  //    cy.get('a[href*="/crm/clients"]').first().click({force: true });
  //   cy.fixture('client').then((client) => {
  //     const clientvaliddata = client.validdata;
  //     const randomEmail = generateRandomEmail('client');

  //     cy.createClient(
  //       clientvaliddata.nom,
  //       clientvaliddata.prenom,
  //       randomEmail,
  //       clientvaliddata.statut,
  //       clientvaliddata.telephone,
  //       clientvaliddata.source,
  //       clientvaliddata.commentaire,
  //       clientvaliddata.responsable,
  //       clientvaliddata.dateNaissance,
  //       clientvaliddata.lieuNaissance,
  //       clientvaliddata.nationalite,
  //       clientvaliddata.rue,
  //       clientvaliddata.codePostale,
  //       clientvaliddata.ville,
  //       clientvaliddata.pays,
  //       clientvaliddata.etatCivile,
  //       clientvaliddata.residencePrincipale,
     
  //     );
  //     cy.get('[id="client_save"]').click();
  //     cy.DeletedClientFormDetails(
  //       randomEmail,
  //     );
  //   });

  // });
});

