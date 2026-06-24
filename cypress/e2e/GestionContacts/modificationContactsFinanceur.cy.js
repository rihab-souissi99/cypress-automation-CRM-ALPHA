import { generateRandomEmail } from '../../support/generateEmail';

describe('Modifier un contact financeur', () => {
    let randomEmail = '';
    let financeurvaliddata = '';
    it('Modifier un contact de financeur avec des données valides', () => {
         cy.fixture('financeur').then((financeur) => {
      const contactFinanceurvaliddata = financeur.contactfinaceurValidData;
      const editcontactfinaceur = financeur.editcontactfinaceur;
      financeurvaliddata = financeur.validdata;
       randomEmail = generateRandomEmail('ContactFinanceur');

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

    cy.get('[id="contact_financeur_save"]').click();

            cy.editContactFinanceur(
                financeurvaliddata.libelle,
                randomEmail,
                editcontactfinaceur.nom,
                editcontactfinaceur.prenom,
                null,
                editcontactfinaceur.fonction,
                editcontactfinaceur.telephone,
                editcontactfinaceur.zoneGéographique,
                editcontactfinaceur.pourcentageRemunération,
                editcontactfinaceur.plafond,
                editcontactfinaceur.commentaire,
            );
        });

       cy.get('[id="contact_financeur_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
    });

    it('Modifier un contact de financeur avec des données invalides', () => {
        cy.fixture('financeur').then((financeur) => {
      const editcontactfinaceur = financeur.contactfinaceurInvalidData;

           cy.editContactFinanceur(
                financeurvaliddata.libelle,
                randomEmail,
                editcontactfinaceur.nom,
                editcontactfinaceur.prenom,
                editcontactfinaceur.email,
                editcontactfinaceur.fonction,
                editcontactfinaceur.telephone,
                editcontactfinaceur.zoneGéographique,
                editcontactfinaceur.pourcentageRemunération,
                editcontactfinaceur.plafond,
                editcontactfinaceur.commentaire,
            );
        });

       cy.get('[id="contact_financeur_save"]').click();
        cy.contains('Cette valeur n\'est pas une adresse email valide.').should('be.visible');
        cy.contains('Le numéro de téléphone doit être au format suivant (ex: 01 23 45 67 89 ou +33 1 23 45 67 89).').should('be.visible');
        cy.contains('Veuillez saisir un nombre.').should('be.visible');
        cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
    });

    // it('Modifier un contact de financeur avec des données vides', () => {
    //     cy.fixture('financeur').then((financeur) => {
    //   const emptycontactfinaceur = financeur.emptycontactfinaceur;

    //        cy.editContactFinanceur(
    //             financeurvaliddata.libelle,
    //             randomEmail,
    //             emptycontactfinaceur.nom,
    //             emptycontactfinaceur.prenom,
    //             emptycontactfinaceur.email,
    //             emptycontactfinaceur.fonction,
    //             emptycontactfinaceur.telephone,
    //             emptycontactfinaceur.zoneGéographique,
    //             emptycontactfinaceur.pourcentageRemunération,
    //             emptycontactfinaceur.plafond,
    //             emptycontactfinaceur.commentaire,
    //         );
    //     });

    //    cy.get('[id="contact_financeur_save"]').click();
    //     cy.contains('Entrez le prénom.').should('be.visible');
    //     cy.contains('Entrez le nom.').should('be.visible');
    //     cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
    // });
    it('Modifier un contact de financeur avec un email existe déjà', () => {
        cy.fixture('financeur').then((financeur) => {
        const editcontactfinaceur = financeur.editcontactfinaceur;

           cy.editContactFinanceur(
                financeurvaliddata.libelle,
                randomEmail,
                editcontactfinaceur.nom,
                editcontactfinaceur.prenom,
                randomEmail,
                editcontactfinaceur.fonction,
                editcontactfinaceur.telephone,
                editcontactfinaceur.zoneGéographique,
                editcontactfinaceur.pourcentageRemunération,
                editcontactfinaceur.plafond,
                editcontactfinaceur.commentaire,
            );
        });

       cy.get('[id="contact_financeur_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
    });
});
