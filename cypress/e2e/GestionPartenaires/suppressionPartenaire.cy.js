
import { generateRandomEmail } from '../../support/generateEmail';

describe('Suppression d\'un partenaire', () => {
    let RandomEmail = '';
    let financeurName = '';
    it('supprimer un partenaire depuis la liste des partenaires', () => {
        cy.fixture('partenaire').then((partenaire) => {
            const partenaireValid = partenaire.partenaireValid;
            RandomEmail = generateRandomEmail('Partenaire');

            cy.fixture('financeur').then((financeur) => {
                financeurName = financeur.validdata;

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
                cy.DeletedPartenaire(
                    RandomEmail,
                );
                cy.contains('La suppression a été effectuée avec succès').should('be.visible');
            });
        });
    });
    
});


