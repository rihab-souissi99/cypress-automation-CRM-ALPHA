import { generateRandomEmail ,generateRandomName } from '../../support/generateEmail';

export function testShowAdmin() {
    describe('Afficher admin', () => {
       let randomNameAdmin = '';
        // beforeEach(() => {
        //     cy.fixture('user').then((user) => {
        //         const validUser = user.validdata;
        //         cy.login(validUser.email, validUser.password);
        //     });
        // });
        it('Vérifier si les informations utilisateur sont affichées', () => {
            cy.contains('Gestion Utilisateurs').click();
            cy.fixture('admin').then((admin) => {
                const adminvaliddata = admin.validdata;
                const randomEmail = generateRandomEmail('admin');
                     randomNameAdmin = generateRandomName('admin');
                cy.createAdmin(
                    adminvaliddata.prenom,
                    randomNameAdmin,
                    randomEmail,
                    adminvaliddata.telephone,
                    adminvaliddata.AdressePostale,
                    adminvaliddata.formationContinue,
                    adminvaliddata.carteVisite,
                    adminvaliddata.numserieordinateur
                );
                cy.get('[name="administrateur[save]"]').click()
                cy.ShowAdmin( randomEmail, adminvaliddata);
            });
            cy.contains('Modifier').should('be.visible');
            cy.contains('Supprimer').should('be.visible');
        });
    });
}

// export function testShowMandataire() {
//     describe('Afficher Mandataire', () => {
//           let randomNameMandataire = '';
//         // beforeEach(() => {
//         //     cy.fixture('user').then((user) => {
//         //         const validUser = user.validdata;
//         //         cy.login(validUser.email, validUser.password);
//         //     });
//         // });
//         it('Vérifier si les informations utilisateur sont affichées', () => {
//             cy.contains('Gestion Utilisateurs').click();
//             cy.fixture('mandataire').then((mandataire) => {
//                 const mandatairevaliddata = mandataire.validdata;
//                 const randomEmail = generateRandomEmail('mandataire');
//                     randomNameMandataire = generateRandomName('mandataire');
//                 cy.createMandataire(
//                       mandatairevaliddata.raisonSociale,
//                       mandatairevaliddata.siren,
//                       mandatairevaliddata.prenom,
//                       randomNameMandataire,
//                       randomEmail,
//                       mandatairevaliddata.statut,
//                       mandatairevaliddata.emailPersonnel,
//                       mandatairevaliddata.telephone,
//                       mandatairevaliddata.rue,
//                       mandatairevaliddata.codePostal,
//                       mandatairevaliddata.ville,
//                       mandatairevaliddata.pays,
//                       mandatairevaliddata.iban,
//                       mandatairevaliddata.ETP,
//                       mandatairevaliddata.datesignature,
//                       mandatairevaliddata.numeroOrias,
//                       mandatairevaliddata.oriasCategory,
//                       mandatairevaliddata.RCpro,
//                       mandatairevaliddata.carteVisite,
//                       mandatairevaliddata.renouvellementOrias,
//                       mandatairevaliddata.rcProDate,
//                       mandatairevaliddata.mediateurConsommation,
//                       mandatairevaliddata.formationContinueDate,
//                       mandatairevaliddata.associationPro

//                 );
//                 cy.get('[id="mandataire_save"]').click()
//                 cy.ShowMandataire(randomNameMandataire, mandatairevaliddata);
//             });
//             cy.contains('Modifier').should('be.visible');
//             cy.contains('Supprimer').should('be.visible');
//         });
//     });
// }

export function testShowAdminAsAdmin () {
    describe('Voir détails de administrateur', () => {
        it('Vérifier page détails de l\'administrateur', () => {
            cy.contains('Gestion Utilisateurs').click();
            cy.get('input[type=search]', { timeout: 10000 }).should('be.visible').clear().type('Administrateur');
            cy.get('table tbody tr').first().within(() => {
                cy.get('[title="Voir détails"]').click({ force: true });
            });
            cy.contains('Modifier').should('not.exist');
            cy.contains('Supprimer').should('not.exist');
        });
    });
  describe('Vérifier droit d\'accès de administrateur', () => {
  it('Vérifier les actions disponibles sur la liste utilisateurs', () => {

    cy.visit('/crm/utilisateurs');
    cy.get('input[type=search]', { timeout: 10_000 })
      .should('be.visible').clear().type('Administrateur');

    cy.get('table tbody tr').first().within(() => {
      cy.get('[title="Voir détails"]').should('exist');
      cy.get('[title="Modifier"]').should('not.exist');
      cy.get('[title="Envoyer l’accès"]').should('not.exist');
      cy.get('[title="Envoyer une note"]').should('not.exist');
      cy.get('[title="Supprimer"]').should('not.exist');
    });

    cy.get('input[type=search]', { timeout: 10_000 }).should('be.visible').clear().type('Mandataire');

    cy.get('table tbody tr').first().within(() => {
      cy.get('[title="Voir détails"]').should('exist');
      cy.get('[title="Modifier"]').should('exist');
      cy.get('[title="Envoyer une note"]').should('exist');
      cy.get('[title="Supprimer"]').should('exist');

      cy.root().then($row => {
        const hasAccessIcon = $row.find('[title="Envoyer l’accès"]').length > 0;

        if (hasAccessIcon) {
          cy.log('l\'accés n\'a pas encore envoyer au utilisateurs');
          cy.wrap($row).find('[title="Envoyer l’accès"]').should('be.visible');
        } else {
          cy.log('l\'accés est envoyer au utilisateurs avec succés ');
        }
      });
    });
  });
});

}
