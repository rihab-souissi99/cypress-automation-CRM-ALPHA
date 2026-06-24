import { generateRandomName } from '../../support/generateEmail';

describe('Test importation des fichiers', () => {
    let randomDossier;
    let fichiers;
    it('Importer des fichier avec de type valides', () => {

        randomDossier = generateRandomName('Dossier');
        cy.wait(500);
           cy.get('a[href*="/crm/profile"]').first().click({ force: true });;
        cy.createDossier(randomDossier);
        cy.contains('Ajouter').click();
        cy.fixture('dossier').then((data) => {
            fichiers = data.validdata.fichiers;
            cy.uploadFiles(randomDossier, fichiers);
        });
        cy.fixture('dossier').then((data) => {
            fichiers = data.invalidTaillefichier.fichiers;
            cy.uploadFiles(randomDossier, fichiers);
            cy.contains("Le fichier 10mb.pdf dépasse 10 Mo.").should('exist');
        });
    });

    it('Renommer deux fichier  avec meme nom lors d\'importer', () => {
        cy.wait(10000);
         cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.fixture('dossier').then((data) => {
            fichiers = data.validdata.fichiers;
            const filName = data.samefileName.Nomfichiers;
            cy.uploadFiles(randomDossier, fichiers);
            cy.RenameSameNameFilesUpload(randomDossier, fichiers, filName);
            cy.contains('Ce nom est déjà utilisé.').should('be.visible');

        });
    });
    it('Supprimer une fichier lors d\'importer', () => {
        cy.wait(10000);
          cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.fixture('dossier').then((data) => {
            fichiers = data.validdata.fichiers;
            const filName = data.renameFichier.Nomfichiers;
            cy.uploadFiles(randomDossier, fichiers);
            cy.DeleteFilesUpload();
        });
    });
    it('Vider le nom du fichier lors d\'importer', () => {
        cy.wait(10000);
          cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.fixture('dossier').then((data) => {
            fichiers = data.validdata.fichiers;
            const emptyfileName = data.emptyfileName.Nomfichiers;
            cy.uploadFiles(randomDossier, fichiers);
             cy.wait(10000);
            cy.RenameFilesUpload(randomDossier, fichiers, emptyfileName);
            cy.contains('Le nom ne peut pas être vide.').should('be.visible');

        });
    });


});

