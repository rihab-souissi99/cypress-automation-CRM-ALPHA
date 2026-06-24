import { generateRandomName, generateRandomEmail } from '../../support/generateEmail';

describe('Test création des dossiers pour mandataire', () => {
    let randomDossier;
    let fichiers;
    let randomNameMandataire;
    before(() => {
        randomDossier = generateRandomName('Dossier');
        cy.writeFile('cypress/fixtures/temporaire.json', { dossier: randomDossier });
    });
    it('Créer dossier et importer des fichiers valides', () => {
         cy.get('a[href*="/crm/utilisateurs"]').first().click({ force: true });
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
        cy.get('a[href^="/crm/mandataire/"]').invoke('attr', 'href').then(cy.visit)
    });
        cy.fixture('dossier').then((data) => {
            fichiers = data.validdata.fichiers;
            cy.createFichierForMandataire(randomDossier, fichiers);
        });
    });

});
