const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // baseUrl: 'https://crm-develop.xperwebplus.fr',
     baseUrl: 'https://localhost:8000',
    // baseUrl: 'https://crm-recette.xperwebplus.fr',

    
    viewportWidth: 1600,  // Largeur par défaut de la fenêtre
    viewportHeight: 1000,  // Hauteur par défaut de la fenêtre
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 120000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    slowTestThreshold: 5000,
    chromeWebSecurity: false,
    screenshotOnRunFailure: false,
    video: false,
    experimentalStudio: true,

    experimentalModifyObstructiveThirdPartyCode: true,

    // specPattern: 'cypress/e2e/*.cy.js', 
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // env: {
    //   local: {
    //     baseUrl: 'https://localhost:8000',
    //   },
    //   dev: {
    //     baseUrl: 'https://crm-develop.xperwebplus.fr',
    //   },
    //   recette: {
    //     baseUrl: 'https://crm-recette.xperwebplus.fr',
    //   },

    // },
  },


});