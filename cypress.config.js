const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "4pfx5v",
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://www.automationpratice.com.br',
    defaultCommandTimeout: 15000,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
