import { generateRandomEmail } from '../../support/generateEmail';

export function testshowclientAsAdmin() {
  describe('Afficher le Client', () => {
    beforeEach(() => {
      // cy.fixture('user').then((user) => {
      //     const validUser = user.validdata;
      //     cy.login(validUser.email, validUser.password);
      // });
     cy.get('a[href*="/crm/clients"]').first().click({force: true });
    });

    it('Vérifier que les informations du client sont affichées', () => {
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
        cy.ShowClient(clientvaliddata);
        cy.contains('Modifier').should('be.exist');
        cy.contains('Supprimer').should('be.exist');
      });
    });
  });
}

export function testshowclientAsMandataire() {
  describe('Afficher le Client', () => {
    beforeEach(() => {
      // cy.fixture('user').then((user) => {
      //     const validUser = user.validdata;
      //     cy.login(validUser.email, validUser.password);
      // });
       cy.get('a[href*="/crm/clients"]').first().click({force: true });
    });

    it('Vérifier que les informations du client sont affichées', () => {
      cy.fixture('client').then((client) => {
        const clientvaliddata = client.validdata;
        const randomEmail = generateRandomEmail('client');

        cy.createClientAsMandataire(
           clientvaliddata.nom,
                clientvaliddata.prenom,
                randomEmail,
                clientvaliddata.statut,
                clientvaliddata.telephone,
                clientvaliddata.source,
                clientvaliddata.commentaire,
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
        cy.ShowClientAsMandataire(clientvaliddata);
        cy.contains('Supprimer').should('not.be.exist');
      });
    });
  });
}
