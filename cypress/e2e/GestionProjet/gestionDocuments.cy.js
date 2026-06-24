import { generateRandomName } from '../../support/generateEmail';

describe('Test Gestion des dossiers & fichiers', () => {

    const sourceFolder = 'Dossier Test';
    const targetFolder = 'Dossier Destination';

    let projectName;
    let firstFileName = null;

    const processFiles = (index = 0) => {

        cy.get('.border.rounded.shadow-sm').then(($files) => {

            const fileCount = $files.length;

            if (fileCount === 0 || index >= fileCount) {
                cy.log('Tous les fichiers ont été traités');
                return;
            }

            cy.get('.border.rounded.shadow-sm').eq(index).as('currentFile');

            // APERCU
            cy.get('@currentFile').find('[title="Aperçu"]').click({ force: true });
            cy.wait(1000);

            cy.get('.modal.show').should('be.visible');
            cy.wait(1500);

            cy.get('.modal.show .btn-close').click({ force: true });
            cy.wait(1000);

            cy.get('.modal.show').should('not.exist');

            // MODIFIER
            cy.intercept('POST', '**/file/rename/**').as('updateFile');

            const newFileName = `File QA ${Date.now()}-${index}`;

            cy.get('@currentFile').find('[title="Modifier"]').click({ force: true });
            cy.wait(1000);

            cy.get('.modal.show').should('be.visible');

            cy.get('#edit-file-name')
                .clear()
                .type(newFileName, { delay: 100 });

            cy.wait(1000);

            cy.contains('.modal.show button', 'Enregistrer').click();

            cy.wait('@updateFile');
            cy.wait(1500);

            if (index === 0) {
                firstFileName = newFileName;
            }

            // TELECHARGER
            cy.get('@currentFile').find('[title="Télécharger"]').click({ force: true });
            cy.wait(2000);

            processFiles(index + 1);
        });
    };

    it('Gestion complète dossiers + fichiers', () => {

        cy.visit('/crm/projet/ajouter');
        cy.wait(2000);

        cy.fixture('projet').then((projet) => {

            const validaData = projet.validaData;

            projectName = `${validaData.nomProjet}-${Date.now()}`;

            cy.createProject(
                projectName,
                validaData.client,
                validaData.DeminationSociale
            );
        });

        cy.wait(2000);

        cy.get('#projet_save').click();
        cy.wait(2000);

        // DOSSIER SOURCE
        cy.contains('Ajouter dossier').click();
        cy.wait(1000);

        cy.get('#folder-name').type(sourceFolder, { delay: 100 });
        cy.wait(500);

        cy.contains('.modal.show button', 'Ajouter').click();
        cy.wait(1500);

        cy.contains(sourceFolder).should('be.visible');

        // DOSSIER DESTINATION
        cy.contains('Ajouter dossier').click();
        cy.wait(1000);

        cy.get('#folder-name').type(targetFolder, { delay: 100 });
        cy.wait(500);

        cy.contains('.modal.show button', 'Ajouter').click();
        cy.wait(1500);

        cy.contains(targetFolder).should('be.visible');

        // OUVRIR DOSSIER SOURCE
        cy.contains(sourceFolder).click();
        cy.wait(1500);

        // UPLOAD
        cy.contains('Ajouter des fichiers').click();
        cy.wait(1000);

        cy.fixture('dossier').then((data) => {
            cy.get('input[type="file"][multiple]')
                .attachFile(data.validdata.fichiers);
        });

        cy.wait(1000);

        cy.contains('.modal.show button', 'Ajouter').click();

        cy.contains('.modal.show button', 'Fermer', { timeout: 30000 })
            .should('be.visible');

        cy.wait(3000);

        cy.contains('.modal.show button', 'Fermer').click();
        cy.wait(2000);

        // TRAITEMENT DE TOUS LES FICHIERS
        processFiles();

        // DEPLACER LE PREMIER FICHIER
        cy.then(() => {

            cy.log(`Premier fichier : ${firstFileName}`);

            cy.intercept('POST', '**/file/move/**').as('moveFile');

            cy.contains('.border.rounded.shadow-sm', firstFileName, { timeout: 10000 })
                .should('exist')
                .within(() => {
                    cy.get('[title="Déplacer"]').click({ force: true });
                });

            cy.wait(1000);

            cy.get('.modal.show').should('be.visible');

            cy.contains('.modal.show label', targetFolder)
                .parent()
                .find('input[type="radio"]')
                .check({ force: true });

            cy.wait(1000);

            cy.contains('.modal.show button', 'Sauvegarder').click();

            cy.wait('@moveFile');
            cy.wait(2000);

             cy.get('button[title="Imprimer"]').click();
          
        });
    });
});