import { generateRandomEmail, generateRandomName} from '../../support/generateEmail';
export function testSendAccessAdmin() {
describe('SendAccess Admin', () => {
    let randomNameAdmin = '';
    beforeEach(() => {
        // cy.fixture('user').then((user) => {
        //     const validUser = user.validdata;
        //     cy.login(validUser.email, validUser.password);
        // });
        cy.contains('Gestion Utilisateurs').click();
    });

    it('Envoyer accés au administarteur', () => {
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
            cy.get('[name="administrateur[save]"]').click()
            cy.SendAccess(
                randomEmail,
            );
            cy.origin('https://mailer.xperwebplus.fr', { args: { email:randomEmail } }, ({ email }) => {
                cy.visit('/');
                cy.contains('MS FINANCEMENT - Informations de connexion').last().click();
                cy.contains(email).should('exist').then(() => {
                    cy.log("L'e-mail d'accès a bien été envoyé à l'administrateur créé.");
                });
            });
            
        });
        
    });
});
}
export function testSendAccessMandataire() {
describe('SendAccess Mandataire', () => {
        let randomNameMandataire = '';
    beforeEach(() => {
      
        cy.contains('Gestion Utilisateurs').click();
    });

    it('Envoyer accés au mandataire', () => {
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
            cy.get('[id="mandataire_save"]').click()
            cy.SendAccess(
                randomNameMandataire,
            );
            cy.origin('https://mailer.xperwebplus.fr', { args: { email:randomEmail } }, ({ email }) => {
                cy.visit('/');
                cy.contains('MS FINANCEMENT - Informations de connexion').last().click();
                cy.contains(email).should('exist').then(() => {
                    cy.log("L'e-mail d'accès a bien été envoyé au mandataire créé.");
                });
            });
        });
    });
});
}
