   import { generateRandomName } from '../../support/generateEmail';
   
   describe('Test création des dossiers pour mandataire', () => {
       let randomDossier;
       let fichiers;
       let mandataireEmail;
       before(() => {
           randomDossier = generateRandomName('Dossier');
           cy.writeFile('cypress/fixtures/temporaire.json', { dossier: randomDossier });
       });
   it('Vérifier l\'affichage des fichier', () => {
       cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;

            cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(mandataireEmail);
            cy.get('table tbody tr').first().within(() => {
              cy.get('a[href*="/crm/utilisateurs/"][href$="/modifier"]').invoke('removeAttr', 'target').first().click({ force: true });

            });
        });
        cy.ShowFiles(randomDossier);
    });
    it('Télécharger une fichier', () => {
        cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;

            cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(mandataireEmail);
            cy.get('table tbody tr').first().within(() => {
              cy.get('a[href*="/crm/utilisateurs/"][href$="/modifier"]').invoke('removeAttr', 'target').first().click({ force: true });

            });
        });
        cy.DownloadFiles(randomDossier);
    });
    it('Imprimer une fichier', () => {
        cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;

            cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(mandataireEmail);
            cy.get('table tbody tr').first().within(() => {
                cy.get('a[href*="/crm/utilisateurs/"][href$="/modifier"]').invoke('removeAttr', 'target').first().click({ force: true });

            });
        });
        cy.ImprimerFiles(randomDossier);
    });
      it('Vérifier les droit d\'accés ', () => {
        cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.readFile('cypress/fixtures/emails.json').then((emails) => {
            mandataireEmail = emails.mandataireEmail;

            cy.get('input[type="search"]', { timeout: 10000 }).should('be.visible').clear().type(mandataireEmail);
            cy.get('table tbody tr').first().within(() => {
                 cy.get('a[href*="/crm/utilisateurs/"][href$="/modifier"]').invoke('removeAttr', 'target').first().click({ force: true });

            });
        });
        cy.contains('Nouveau Dossier').should('not.be.exist');
        cy.get('button[title="Modifier"]').should('not.be.exist');
          cy.get('button[title="Supprimer"]').should('not.be.exist');
          cy.get('button[title="Ajouter Fichiers"]').should('not.be.exist');

            cy.contains('div.border', randomDossier, { timeout: 10000 }).should('exist').within(() => {
        cy.get('button[title="Étendre"]').click();
        });
        cy.get('button[title="Modifier"]').should('not.be.exist');
         cy.get('button[title="Supprimer"]').should('not.be.exist');
    });
    });
    