describe('Test gestion des notes ', () => {
    let mandataireName = '';

    it('Test envoie des notes au mandataires', () => {
          cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
            mandataireName = data.mandataireName;
    
        cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.wait(1000);
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataireName);
        cy.get('table tbody tr').first().within(() => {
            cy.get('[title="Envoyer une note"]').first().click({ force: true });
            cy.wait(1000);
        });

        cy.fixture('notes').then((notes) => {
            const validdata = notes.validdata;
            cy.createNotes(
                validdata.content,
                validdata.actionDate,
            );
        });
        cy.get('button[form="send-note-form"]').click();

        cy.get('a[href*="/crm/notes"]').first().click({ force: true });
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataireName);
    });
        });

    it('Test envoie de note avec des données invalides', () => {
          cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
            mandataireName = data.mandataireName;
        
        cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.wait(1000);
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataireName);
        cy.get('table tbody tr').first().within(() => {
            cy.get('[title="Envoyer une note"]').first().click({ force: true });
        });

        cy.fixture('notes').then((notes) => {
            const invaliddata = notes.invaliddata;
            cy.createNotes(
                invaliddata.content,
                invaliddata.actionDate, 
            );
        });
        cy.get('button[form="send-note-form"]').click();
    });
    });

    it('Test envoie de note avec des données vide', () => {
          cy.readFile('cypress/fixtures/temporaire.json').then((data) => {
            mandataireName = data.mandataireName;
      
        cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
        cy.wait(1000);
        cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type(mandataireName);
        cy.get('table tbody tr').first().within(() => {
            cy.get('[title="Envoyer une note"]').first().click({ force: true });
        });
        cy.get('button[form="send-note-form"]').click();
    });
      });
});