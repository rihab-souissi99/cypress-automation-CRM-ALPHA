import { generateRandomName } from '../../support/generateEmail';

describe('Test complet des opérations sur fichiers et dossiers', () => {
    let randomDossier;
    let fichiers;

    before(() => {
        randomDossier = generateRandomName('Dossier');
        cy.writeFile('cypress/fixtures/temporaire.json', { dossier: randomDossier });
    });

    describe('CRÉATION DE DOSSIER', () => {
        it('Créer un dossier avec données valides', () => {
            cy.wait(500);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.createDossier(randomDossier);
            cy.contains('Ajouter').click();
            cy.contains('Dossier créé avec succès.').should('be.visible');
        });

        it('Créer un dossier avec un nom déjà existant', () => {
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.createDossier(randomDossier);
            cy.get('#folder-name').type(' ');
            cy.contains('Ajouter').should('have.attr', 'disabled');
            cy.contains('Dossier créé avec succès.').should('not.exist');
        });

        it('Créer un dossier sans nom', () => {
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('Nouveau Dossier').click();
            cy.contains('Ajouter').should('have.attr', 'disabled');
            cy.contains('Dossier créé avec succès.').should('not.exist');
        });
    });

    describe('UPLOAD DE FICHIERS', () => {
        it('Importer des fichiers avec des types valides', () => {
            cy.wait(500);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('Ajouter').click();
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                cy.uploadFiles(randomDossier, fichiers);
                cy.get('.modal-footer').contains('button', 'Ajouter').click();
            });
            cy.wait(1000);
            cy.contains('div.border', randomDossier).should('exist');
        });

        it('Importer des fichiers avec taille invalide (> 10 Mo)', () => {
            cy.wait(500);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Ajouter Fichiers"]').click({ force: true });
            });
            cy.contains('Cliquez pour sélectionner vos fichiers').click();
            cy.fixture('dossier').then((data) => {
                fichiers = data.invalidTaillefichier.fichiers;
                cy.get('input[type="file"][multiple]').should('exist').attachFile(fichiers);
                cy.contains('Le fichier 10mb.pdf dépasse 10 Mo.').should('exist');
            });
        });

        it('Renommer deux fichiers avec le même nom lors d\'import', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                const filName = data.samefileName.Nomfichiers;
                cy.uploadFiles(randomDossier, fichiers);
                cy.RenameSameNameFilesUpload(randomDossier, fichiers, filName);
                cy.contains('Ce nom est déjà utilisé.').should('be.visible');
            });
        });

        it('Supprimer un fichier lors d\'import', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                cy.uploadFiles(randomDossier, fichiers);
                cy.DeleteFilesUpload();
            });
        });

        it('Vider le nom du fichier lors d\'import', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                const emptyfileName = data.emptyfileName.Nomfichiers;
                cy.uploadFiles(randomDossier, fichiers);
                cy.RenameFilesUpload(randomDossier, fichiers, emptyfileName);
                cy.contains('Le nom ne peut pas être vide.').should('be.visible');
            });
        });
    });

    describe('AFFICHAGE ET GESTION DES FICHIERS', () => {
        it('Vérifier l\'affichage des fichiers du dossier', () => {
            cy.wait(500);
            randomDossier = generateRandomName('Dossier');
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                cy.CreateFiles(randomDossier, fichiers);
                cy.ShowFiles(randomDossier);
            });
        });

        it('Afficher la liste complète des fichiers', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Étendre"]').click({ force: true });
            });
            cy.wait(500);
            cy.contains('div.border', randomDossier).find('.list-group-item').should('have.length.greaterThan', 0);
        });
    });

    describe('TÉLÉCHARGEMENT DE FICHIERS', () => {
        it('Télécharger un fichier', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.DownloadFiles(randomDossier);
            cy.wait(1000);
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Télécharger"]').first().should('exist');
            });
        });

        it('Télécharger le dossier complet (ZIP)', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Télécharger"]').should('have.length.at.least', 1);
            });
        });
    });

    describe('IMPRESSION DE FICHIERS', () => {
        it('Imprimer un fichier', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.ImprimerFiles(randomDossier);
            cy.wait(1000);
            cy.get('button[title="Imprimer"]').should('exist');
        });

        it('Imprimer avec aperçu', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Étendre"]').click({ force: true });
            });
            cy.wait(1000);
            cy.contains('div.border', randomDossier).find('button[title="Aperçu"]').first().click({ force: true });
            cy.wait(1000);
            cy.get('.modal').should('be.visible');
        });
    });

    describe('RENOMMAGE DE FICHIERS', () => {
        it('Renommer un fichier avec un nom valide', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.fixture('dossier').then((data) => {
                const validName = data.renameFichier.Nomfichiers;
                cy.EditeFiles(randomDossier, validName);
                cy.wait(500);
                cy.get('#edit-file-name').clear().type(validName).blur();
                cy.contains('button', 'Confirmer').click();
            });
        });

        it('Renommer un fichier avec un nom déjà existant', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.fixture('dossier').then((data) => {
                const nomExistant = data.existFileName.Nomfichiers;
                cy.EditeFiles(randomDossier, nomExistant);
                cy.wait(500);
                cy.contains('Ce nom est déjà utilisé.').should('be.visible');
            });
        });

        it('Renommer un fichier avec un nom vide', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Étendre"]').click();
                cy.contains('.d-flex.align-items-center.gap-2.small', 'testjpg')
                    .parents('.d-flex.justify-content-between')
                    .within(() => {
                        cy.get('button[title="Modifier"]').click();
                    });
            });
            cy.wait(500);
            cy.get('#edit-file-name').clear().blur();
            cy.contains('button', 'Confirmer').should('have.attr', 'disabled');
        });

        it('Renommer un fichier avec des caractères spéciaux', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Étendre"]').click();
                cy.contains('.d-flex.align-items-center.gap-2.small', 'testjpg')
                    .parents('.d-flex.justify-content-between')
                    .within(() => {
                        cy.get('button[title="Modifier"]').click();
                    });
            });
            cy.wait(500);
            cy.get('#edit-file-name').clear().type('Fichier_@#$_2024.jpg').blur();
            cy.contains('button', 'Confirmer').click();
        });
    });

    describe('SUPPRESSION DE FICHIERS', () => {
        it('Supprimer un fichier', () => {
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.DeleteFiles(randomDossier);
            cy.contains('Fichier supprimé avec succès.').should('be.visible');
        });

        it('Annuler la suppression d\'un fichier', () => {
            cy.wait(1000);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
                cy.get('button[title="Étendre"]').click();
                cy.contains('.d-flex.align-items-center.gap-2.small', 'testjpg')
                    .parents('.d-flex.justify-content-between')
                    .within(() => {
                        cy.get('button[title="Supprimer"]').click();
                    });
            });
            cy.contains('Annuler').click();
            cy.contains('Fichier supprimé avec succès.').should('not.exist');
        });
    });

    describe('OPÉRATIONS COMBINÉES', () => {
        it('Créer un dossier, uploader un fichier, le renommer et le télécharger', () => {
            const newDossier = generateRandomName('Dossier');
            
            cy.wait(500);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.createDossier(newDossier);
            cy.contains('Ajouter').click();
            cy.contains('Dossier créé avec succès.').should('be.visible');

            cy.wait(1000);
            cy.contains('Ajouter').click();
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                cy.uploadFiles(newDossier, fichiers);
                cy.get('.modal-footer').contains('button', 'Ajouter').click();
            });

            cy.wait(1000);
            cy.fixture('dossier').then((data) => {
                const validName = data.renameFichier.Nomfichiers;
                cy.EditeFiles(newDossier, validName);
                cy.wait(500);
                cy.get('#edit-file-name').clear().type(validName).blur();
                cy.contains('button', 'Confirmer').click();
            });

            cy.wait(1000);
            cy.DownloadFiles(newDossier);
        });

        it('Créer un dossier, uploader plusieurs fichiers et les imprimer', () => {
            const newDossier = generateRandomName('Dossier');
            
            cy.wait(500);
            cy.get('a[href*="/crm/profile"]').first().click({ force: true });
            cy.createDossier(newDossier);
            cy.contains('Ajouter').click();
            cy.contains('Dossier créé avec succès.').should('be.visible');

            cy.wait(1000);
            cy.contains('Ajouter').click();
            cy.fixture('dossier').then((data) => {
                fichiers = data.validdata.fichiers;
                cy.uploadFiles(newDossier, fichiers);
                cy.get('.modal-footer').contains('button', 'Ajouter').click();
            });

            cy.wait(1000);
            cy.ImprimerFiles(newDossier);
        });
    });
});
