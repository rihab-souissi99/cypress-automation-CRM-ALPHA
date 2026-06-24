Cypress.Commands.add('createNotes', (
    content,
    actionDate
) => {
    if (content) cy.get('#note_content').clear().type(content);
    if (actionDate) {
        cy.get('#note_actionDate').clear().type(actionDate);
    }
});