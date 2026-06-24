import { generateRandomName } from '../../support/generateEmail';

describe('Test gestion des fichiers d\'un dossier', () => {
    let randomDossier;
    let fichiers;
    it('Vérifier l\'affichage des fichier', () => {

        randomDossier = generateRandomName('Dossier');
        cy.fixture('dossier').then((data) => {
            fichiers = data.validdata.fichiers;
            cy.CreateFiles(randomDossier, fichiers);
            cy.ShowFiles(randomDossier);

        });
    });
    it('Télécharger une fichier', () => {
        cy.wait(1000);
        cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.DownloadFiles(randomDossier);
    });
    it('Imprimer une fichier', () => {
        cy.wait(1000);
           cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.ImprimerFiles(randomDossier);
    });
    // 22-6-later it('Modifier une fichier avec un nom valides', () => {
    //      cy.wait(10000);
    //       cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    //     cy.fixture('dossier').then((data) => {
    //         const validName = data.renameFichier.Nomfichiers;
    //         cy.EditeFiles(randomDossier, validName);

    //     });
    // });
    // it('Modifier une fichier avec un nom exist déjà', () => {
    //     cy.wait(10000);
    //       cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    //     cy.fixture('dossier').then((data) => {
    //         const nomExistant = data.existFileName.Nomfichiers;
    //         cy.EditeFiles(randomDossier, nomExistant);
    //         cy.contains('Ce nom est déjà utilisé.').should('be.visible');

    //     });
    // });
    // it('Supprimer une fichier', () => {
    //        cy.wait(10000);
    //        cy.get('a[href*="/crm/profile"]').first().click({ force: true });
    //     cy.DeleteFiles(randomDossier);
    //     cy.contains('Fichier supprimé avec succès.').should('be.visible');


    // });
    



});

