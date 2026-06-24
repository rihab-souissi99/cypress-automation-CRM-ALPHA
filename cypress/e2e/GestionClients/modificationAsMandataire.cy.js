import { generateRandomEmail } from '../../support/generateEmail';

describe('Modifier un client', () => {
    let randomEmail = '';

    beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        cy.get('a[href*="/crm/clients"]').first().click({force: true });
    });

    it('Modifier un client avec des données valides', () => {
        cy.fixture('client').then((client) => {
            const clientvaliddata = client.validdata;
            randomEmail = generateRandomEmail('admin');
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
            cy.EditClientAsMandataire(
                randomEmail,
                clientvaliddata.nom,
                clientvaliddata.prenom,
                null,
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
        });
        cy.get('[id="client_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
        cy.url().should('include', '/crm/clients', 'vérifier l\'url : l\'utilisateur rediriger vers l\'interface de liste des Gestion Clients ');
    });

    it('Modifier un client avec des données invalides', () => {
        cy.fixture('client').then((client) => {
            const editinvalidclient = client.invaliddata;

            cy.EditClientAsMandataire(
                randomEmail,
                editinvalidclient.nom,
                editinvalidclient.prenom,
                editinvalidclient.email,
                null,
                editinvalidclient.telephone,
                null,
                editinvalidclient.commentaire,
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
        //22-6-later cy.contains('l\'âge doit être supérieur à 18 ans.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    });

    it('Modifier un client avec un email existant', () => {
        cy.fixture('client').then((client) => {
            const existemailclient = client.existemail;
            cy.EditClientAsMandataire(
                randomEmail,
                null,
                null,
                existemailclient.email,
            );
        });
        cy.get('[id="client_save"]').click();
        cy.contains('Cet email est déjà utilisé.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    });

    it('Modifier un client avec des données vides', () => {
        cy.fixture('client').then((client) => {
            const emptylclient = client.empty;
            cy.EditClientAsMandataire(
                randomEmail,
                emptylclient.nom,
                emptylclient.prenom,
                emptylclient.email,
                null,
                emptylclient.telephone,
                emptylclient.source,
                emptylclient.commentaire,
                emptylclient.dateNaissance,
                emptylclient.lieuNaissance,
                null,
                emptylclient.rue,
                emptylclient.codePostale,
                emptylclient.ville,
                null,
                emptylclient.etatCivile,
                emptylclient.residencePrincipale,
             
            );
        });
        cy.get('[id="client_save"]').click();
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Entrez l\'adresse email.').should('be.visible');
        cy.contains('Entrez le numéro de téléphone.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('be.not.exist');
    });
});
