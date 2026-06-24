import { generateRandomEmail } from '../../support/generateEmail';

describe('Modifier un partenaire', () => {
    let RandomEmail = '';
    let RandomEmail2='';
    it('Modifier un partenaire relative à un agent finaneur', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.editpartenaireValid;
            RandomEmail = generateRandomEmail('Partenaire');
            cy.fixture('financeur').then((financeur) => {
                const financeurName = financeur.validdata;

                cy.createPartenaireWithAgentFinanceur(
                    partenaireValid.prenom,
                    partenaireValid.nom,
                    RandomEmail,
                    partenaireValid.statut,
                    partenaireValid.telephone,
                    partenaireValid.fonction,
                    financeurName.libelle,
                );
                cy.get('[id="partenaire_save"]').click();
                cy.contains("L'ajout a été effectué avec succès").should('be.visible');
                cy.EditPartenaireWithAgentFinanceur(
                    RandomEmail,
                    partenaireValid.prenom,
                    partenaireValid.nom,
                    null,
                    partenaireValid.telephone,
                    partenaireValid.fonction,
                    financeurName.libelle,
                )

                cy.get('[id="partenaire_save"]').click();
                cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
                cy.get('a[href*="/crm/partenaires"]').first().click({ force: true });
                cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(RandomEmail);
                cy.contains(financeurName.libelle).should('exist');
                cy.contains('tr', financeurName.libelle).within(() => {
                    cy.get('a[href*="/crm/financeur/"]').invoke('removeAttr', 'target').click({ force: true });
                    cy.log('consulter le détails de financeur associé ')
                });
            });
        });
    });
    //22-6-later 
    // it('Modifier un partenaire n\'est pas associés à aucun financeur', () => {
    //     cy.fixture('partenaire').then((partenaire) => {
    //         const editpartenaireValid = partenaire.editpartenaireValid;
    //         const partenaireValid = partenaire.partenaireValid;
    //         RandomEmail2 = generateRandomEmail('Partenaire');
    //         cy.wait(2000)
    //         cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
    //             const fonctionsName = data.fonctions;

    //             cy.createPartenaire(
    //                 partenaireValid.prenom,
    //                 partenaireValid.nom,
    //                 RandomEmail2,
    //                 partenaireValid.statut,
    //                 partenaireValid.telephone,
    //                 fonctionsName
    //             );

    //             cy.get('[id="partenaire_save"]').click();

    //             cy.EditPartenaire(
    //                 RandomEmail2,
    //                 editpartenaireValid.prenom,
    //                 editpartenaireValid.nom,
    //                 null,
    //                 partenaireValid.telephone,
    //                 fonctionsName,
    //             )

    //             cy.get('[id="partenaire_save"]').click();
    //             cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
    //             cy.log('Cette partenaire n\'est pas associés à aucun financeur');
    //         });
    //     });
    // });
    // it('Modifier un partenaire avec un email existe déjà ', () => {
    //     cy.fixture('partenaire').then((partenaire) => {
    //         const partenaireValid = partenaire.editpartenaireValid;

    //         cy.EditPartenaire(
    //             RandomEmail,
    //             partenaireValid.prenom,
    //             partenaireValid.nom,
    //             RandomEmail2,
    //             partenaireValid.telephone,
    //             partenaireValid.fonction,
    //         )

    //         cy.get('[id="partenaire_save"]').click();
    //         cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
    //         cy.contains('Cet email est déjà utilisé.').should('be.exist');
    //     });
    // });
     it('Modifier un partenaire avec des données vides', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.emptypartenaire;

            cy.EditPartenaire(
                RandomEmail,
                partenaireValid.prenom,
                partenaireValid.nom,
                partenaireValid.email,
                null,
                partenaireValid.telephone,
                null,
            )
            cy.get('[id="partenaire_save"]').click();
            cy.contains('Entrez le prénom.').should('be.visible');
            cy.contains('Entrez le nom.').should('be.visible');
            cy.contains('Entrez l\'adresse email.').should('be.visible');

            cy.contains("La mise à jour a été effectuée avec succès").should('not.exist');
        });
    });
    

});
