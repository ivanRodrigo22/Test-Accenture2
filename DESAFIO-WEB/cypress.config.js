const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default;

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://demoqa.com/",
    viewportHeight: 1080,
    viewportWidth: 1920,
     supportFile: false,
    screenshotOnRunFailure: true,
    hideXHR: false, 
    chromeWebSecurity: false,
    specPattern: "**/*.feature",
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      on("file:preprocessor", cucumber());
      // implement node event listeners here
    },
  },
});
