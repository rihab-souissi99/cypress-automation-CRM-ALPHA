import { generateRandomEmail } from '../../support/generateEmail';
describe('Suppression d\'un contact financeur ', () => {
    let randomEmail = '';
    let financeurvaliddata = '';
    it('Supprimer un contact financeur a partir de page liste', () => {
        cy.fixture('financeur').then((financeur) => {
            financeurvaliddata = financeur.validdata;
            const contactFinanceurvaliddata = financeur.contactfinaceurValidData;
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
            cy.DeletedContactFinanceur(
                randomEmail,
            );
            cy.contains('La suppression a été effectuée avec succès').should('be.visible');
        });
    });
});