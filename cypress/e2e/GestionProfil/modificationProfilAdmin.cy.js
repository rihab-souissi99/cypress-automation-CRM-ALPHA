describe('Modifier le profil d\'un administrateur', () => {

    it("Modifier le profil d\'un administrateur avec des données valides", () => {
        cy.fixture('admin').then((admin) => {
            const adminvaliddata = admin.validdata;

            cy.EditProfilAdmin(
                adminvaliddata.prenom,
                adminvaliddata.nom,
                adminvaliddata.telephone,
                adminvaliddata.AdressePostale,
                adminvaliddata.formationContinue,
                adminvaliddata.carteVisite,
                adminvaliddata.numserieordinateur
            );
        });
        cy.get('[id="administrateur_save"]').click();
        cy.contains("La mise à jour a été effectuée avec succès").should('be.visible');
    });

    it("Modifier d\'un profil administrateur avec des données invalides", () => {
        cy.fixture('admin').then((admin) => {
            const invaliddata = admin.invaliddata;

            cy.EditProfilAdmin(
                invaliddata.prenom,
                invaliddata.nom,
                invaliddata.telephone,
                invaliddata.AdressePostale,
                invaliddata.formationContinue,
                invaliddata.carteVisite,
                invaliddata.numserieordinateur
            );
        });
        cy.get('[id="administrateur_save"]').click();
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Le numéro de téléphone doit être au format suivant').should('be.visible');
        cy.contains("L'adresse postale doit contenir 5 entier exactement.").should('be.visible');
        cy.contains("Le numéro de série de l’ordinateur doit comporter au minimum 6 caractères.").should('be.visible');
        cy.contains("Le formulaire contient des erreurs.").should('be.visible');
    });

    it("Modifier d\'un profil administrateur avec des données vides", () => {
        cy.fixture('admin').then((admin) => {
            const emptydata = admin.empty;

            cy.EditProfilAdmin(
                emptydata.prenom,
                emptydata.nom,
                emptydata.telephone,
                emptydata.AdressePostale,
                emptydata.formationContinue,
                emptydata.carteVisite,
                emptydata.numserieordinateur
            );
        });
        cy.get('[name="administrateur[save]"]').click();
        cy.contains('Entrez le prénom.').should('be.visible');
        cy.contains('Entrez le nom.').should('be.visible');
        cy.contains('Entrez le numéro de téléphone.').should('be.visible');
        cy.contains("Entrez l'adresse postale .").should('be.visible');
        cy.contains("Le formulaire contient des erreurs.").should('be.visible');

    });

    it("Vérfier readOnly du champs email et statut", () => {
        cy.get('a[href*="/crm/profile"]').first().click({ force: true });
        cy.get('input[id=administrateur_email]').should('have.attr', 'readonly');
        cy.get('select[id=administrateur_status]').should('have.attr', 'readonly');
    });
});

