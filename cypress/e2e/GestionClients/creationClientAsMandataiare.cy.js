import { generateRandomEmail } from '../../support/generateEmail';

describe('Test création Client', () => {
    let randomEmail = "";
    it('Créer un client avec des données valides', () => {
        cy.fixture('client').then((client) => {
            const clientvaliddata = client.validdata;
            randomEmail = generateRandomEmail('client');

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
        });

        cy.get('[id="client_save"]').click();
        cy.contains("L'ajout a été effectué avec succès").should('be.visible');
    });

    // 22-6-later it('Créer un client avec des données invalides', () => {
    //     cy.fixture('client').then((client) => {
    //         const clientinvaliddata = client.invaliddata;
    //         cy.createClientAsMandataire(
    //             clientinvaliddata.nom,
    //             clientinvaliddata.prenom,
    //             clientinvaliddata.email,
    //             null,
    //             clientinvaliddata.telephone,
    //             null,
    //             clientinvaliddata.commentaire,
    //             clientinvaliddata.dateNaissance,
    //             clientinvaliddata.lieuNaissance,
    //             null,
    //             clientinvaliddata.rue,
    //             clientinvaliddata.codePostale,
    //             clientinvaliddata.ville,
    //             null,
    //             null,
    //             null,
            
    //         );
    //     });
    //     cy.get('[id="client_save"]').click();
    //     cy.contains('Entrez le prénom.').should('be.visible');
    //     cy.contains('Entrez le nom.').should('be.visible');
    //     cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
    //     cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
    //     cy.contains('Le code postal doit contenir 5 entier exactement.').should('be.visible');
    //     // cy.contains('l\'âge doit être supérieur à 18 ans.').should('be.visible');
    //     cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
    //     cy.url().should('include', '/crm/clients/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de client ');
    // });

    it('Créer un client avec un email existant', () => {
        cy.fixture('client').then((client) => {
            const existemailclient = client.existemail;
            cy.createClientAsMandataire(
                existemailclient.nom,
                existemailclient.prenom,
                existemailclient.email,
                existemailclient.statut,
                existemailclient.telephone,
                existemailclient.source,
                existemailclient.commentaire,
                existemailclient.dateNaissance,
                existemailclient.lieuNaissance,
                existemailclient.nationalite,
                existemailclient.rue,
                existemailclient.codePostale,
                existemailclient.ville,
                existemailclient.pays,
                existemailclient.etatCivile,
                existemailclient.residencePrincipale,
              
            );
        });
        cy.get('[id="client_save"]').click();
        cy.contains('Cet email est déjà utilisé.').should('be.visible');
        cy.contains("L'ajout a été effectué avec succès").should('be.not.exist');
        cy.url().should('include', '/crm/clients/ajouter', 'vérifier l\'url : l\'utilisateur reste dans l\'interface d\'ajout de client ');
    });

    it('Créer un client inactif', () => {
        cy.fixture('client').then((client) => {
            const inactiveclient = client.inactiveclient;
            const randomEmail = generateRandomEmail('InactiveClient');
            cy.createClientAsMandataire(
                inactiveclient.nom,
                inactiveclient.prenom,
                randomEmail,
                inactiveclient.statut,
                inactiveclient.telephone,
                inactiveclient.source,
                inactiveclient.commentaire,
                inactiveclient.dateNaissance,
                inactiveclient.lieuNaissance,
                inactiveclient.nationalite,
                inactiveclient.rue,
                inactiveclient.codePostale,
                inactiveclient.ville,
                inactiveclient.pays,
                inactiveclient.etatCivile,
                inactiveclient.residencePrincipale,
               

            );
        });
        cy.get('[id="client_save"]').click();
        cy.url().should('include', '/crm/clients', 'vérifier l\'url : l\'utilisateur rediriger vers l\'interface de liste des Gestion des clients ');
    });
});
