import { generateRandomEmail } from '../../support/generateEmail';

describe('Modifier un client', () => {
    let randomEmail = '';

    beforeEach(() => {
        // Connexion utilisateur (commentée, à décommenter si besoin)
        // cy.fixture('user').then((user) => {
        //     const validUser = user.validdata;
        //     cy.login(validUser.email, validUser.password);
        // });
        cy.get('a[href*="/crm/clients"]').first().click({force: true });
    });

    it('Modifier un client avec des données valides', () => {
        cy.fixture('client').then((client) => {
            const clientvaliddata = client.validdata;
            randomEmail = generateRandomEmail('admin');
            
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

            cy.EditClient(
                randomEmail,
               clientvaliddata.nom,
                clientvaliddata.prenom,
                null,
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
        });

        cy.get('[id="client_save"]').click();

 
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
        cy.url().should('include', '/crm/clients', 'Vérifier l\'URL : redirection vers la liste des clients');
    });

    it('Modifier un client avec des données invalides', () => {
        cy.fixture('client').then((client) => {
            const editinvalidclient = client.invaliddata;

            cy.EditClient(
                  randomEmail,
                editinvalidclient.nom,
                editinvalidclient.prenom,
                editinvalidclient.email,
                null,
                editinvalidclient.telephone,
                null,
                editinvalidclient.commentaire,
                null,
                editinvalidclient.dateNaissance,
                editinvalidclient.lieuNaissance,
                null,
                editinvalidclient.rue,
                editinvalidclient.codePostale,
                editinvalidclient.ville,
                null,
                null,
                null,
              
            );
        });

        cy.get('[id="client_save"]').click();
        cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
        cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
        cy.contains('Le code postal doit contenir 5 entier exactement.').should('be.visible');
        // 22-6-later cy.contains('l\'âge doit être supérieur à 18 ans.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
    });

    it('Modifier un client avec un email déjà utilisé', () => {
        cy.fixture('client').then((client) => {
            const existemailclient = client.existemail;
            cy.EditClient(
                randomEmail,
                null,
                null,
                existemailclient.email,
            );
        });

        cy.get('[id="client_save"]').click();

        cy.contains('Cet email est déjà utilisé.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
    });

    it('Modifier un client avec des données vides', () => {
        cy.fixture('client').then((client) => {
            const emptyclient = client.empty;
            cy.EditClient_removeResponsable(
                randomEmail,
               emptyclient.nom,
                emptyclient.prenom,
                emptyclient.email,
                null,
                emptyclient.telephone,
                emptyclient.source,
                emptyclient.commentaire,
                emptyclient.responsable,
                emptyclient.dateNaissance,
                emptyclient.lieuNaissance,
                null,
                emptyclient.rue,
                emptyclient.codePostale,
                emptyclient.ville,
                null,
                emptyclient.etatCivile,
                emptyclient.residencePrincipale,
              
            );
        });

        cy.get('[id="client_save"]').click();

      
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Entrez l\'adresse email.').should('be.visible');
        cy.contains('Entrez le numéro de téléphone.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
    });

    it('Modifier le statut d\'un client en inactif', () => {
        cy.fixture('client').then(() => {
            cy.EditClient(randomEmail);
            cy.get('select[id=client_status]').select('Inactif');
        });

        cy.get('[id="client_save"]').click();

        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
        cy.url().should('include', '/crm/clients', 'Vérifier l\'URL : redirection vers la liste des clients');
    });
});
