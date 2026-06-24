import { generateRandomEmail , generateRandomName } from '../../support/generateEmail';

export function testDeletedSuperAdmin() {
    describe('Suppression SuperAdmin', () => {

        // beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        // });

        it('supprimer le super administrateur depuis la liste des utilisateurs', () => {
            cy.contains('Gestion Utilisateurs').click();
            cy.DeletedSuperAdminFormUsersList();
            cy.contains("La suppression a été effectué avec succès").should('not.be.exist');
        });

        it('supprimer le super administrateur depuis les détails utilisateur', () => {
            cy.contains('Gestion Utilisateurs').click();
            cy.DeletedSuperAdminFormUsersDetails();
            cy.contains("La suppression a été effectué avec succès").should('not.be.exist');
        });
    });
}

export function testDeletedAdmin() {
    describe('Suppression Administrateur', () => {
            let randomNameAdmin = '';

        // beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        // });

        it('supprimer l\'administrateur depuis la liste des utilisateurs', () => {
            cy.contains('Gestion Utilisateurs').click();

            cy.fixture('admin').then((admin) => {
                const validdata = admin.validdata;
                const randomEmail = generateRandomEmail('admin');
                    randomNameAdmin = generateRandomName('mandataire');
                cy.createAdmin(
                    validdata.prenom,
                    randomNameAdmin,
                    randomEmail,
                    validdata.telephone,
                    validdata.AdressePostale,
                    validdata.formationContinue,
                    validdata.carteVisite,
                    validdata.numserieordinateur
                );
                cy.get('[name="administrateur[save]"]').click();
                cy.DeletedUser(
                    randomEmail,
                );
                cy.contains("La suppression a été effectué avec succès").should('be.visible');
            });
        });

        it('supprimer l\'administrateur depuis les détails utilisateur', () => {
            cy.contains('Gestion Utilisateurs').click();

            cy.fixture('admin').then((admin) => {
                const validdata = admin.validdata;
                const randomEmail = generateRandomEmail('admin');
                cy.createAdmin(
                    validdata.prenom,
                    randomNameAdmin,
                    randomEmail,
                    validdata.telephone,
                    validdata.AdressePostale,
                    validdata.formationContinue,
                    validdata.carteVisite,
                    validdata.numserieordinateur
                );
                cy.get('[name="administrateur[save]"]').click();
                cy.DeletedUserFormUsersList(
                    randomEmail,
                );
            });
        });
    });
}

export function testDeletedMandataire() {
    describe('Suppression Mandataire', () => {
           let randomNameMandataire = '';

        // beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        // });

        it('supprimer le mandataire depuis la liste des utilisateurs', () => {
            cy.contains('Gestion Utilisateurs').click();
            cy.fixture('mandataire').then((mandataire) => {
                const validdata = mandataire.validdata;
                const randomEmail = generateRandomEmail('mandataire');
                                    randomNameMandataire = generateRandomName('mandataire');

                cy.createMandataire(
                    validdata.raisonSociale,
                    validdata.siren,
                    validdata.prenom,
                    randomNameMandataire,
                    randomEmail,
                    validdata.statut,
                    validdata.emailPersonnel,
                    validdata.telephone,
                    validdata.rue,
                    validdata.codePostal,
                    validdata.ville,
                    validdata.pays,
                    validdata.iban,
                    validdata.ETP,
                    validdata.datesignature,
                    validdata.numeroOrias,
                    validdata.oriasCategory,
                    validdata.RCpro,
                    validdata.carteVisite,
                    validdata.renouvellementOrias,
                    validdata.rcProDate,
                    validdata.mediateurConsommation,
                    validdata.formationContinueDate,
                    validdata.associationPro
                );
                cy.get('[id="mandataire_save"]').click();
                cy.DeletedUser(
                    randomNameMandataire
                );
                cy.contains("La suppression a été effectuée avec succès").should('be.visible');
            });
        });

        it('supprimer le mandataire depuis les détails utilisateur', () => {
            cy.contains('Gestion Utilisateurs').click();

            cy.fixture('mandataire').then((mandataire) => {
                const validdata = mandataire.validdata;
                const randomEmail = generateRandomEmail('mandataire');
                cy.createMandataire(
                    validdata.raisonSociale,
                    validdata.siren,
                    validdata.prenom,
                    randomNameMandataire,
                    randomEmail,
                    validdata.statut,
                    validdata.emailPersonnel,
                    validdata.telephone,
                    validdata.rue,
                    validdata.codePostal,
                    validdata.ville,
                    validdata.pays,
                    validdata.iban,
                    validdata.ETP,
                    validdata.datesignature,
                    validdata.numeroOrias,
                    validdata.oriasCategory,
                    validdata.RCpro,
                    validdata.carteVisite,
                    validdata.renouvellementOrias,
                    validdata.rcProDate,
                    validdata.mediateurConsommation,
                    validdata.formationContinueDate,
                    validdata.associationPro
                );
                cy.get('[id="mandataire_save"]').click();
                cy.DeletedUserFormUsersList(
                    randomNameMandataire,
                );
            });
        });
    });
}
