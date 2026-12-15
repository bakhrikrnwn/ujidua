const { getNetworkProfile } = require('../../tests/shared/network-profiles');

beforeEach(() => {
  const profileName = Cypress.env('NETWORK_PROFILE') || 'normal';
  const profile = getNetworkProfile(profileName);

  if (profile && Cypress.isBrowser({ family: 'chromium' })) {
    cy.then(async () => {
      await Cypress.automation('remote:debugger:protocol', {
        command: 'Network.enable',
      });
      await Cypress.automation('remote:debugger:protocol', {
        command: 'Network.emulateNetworkConditions',
        params: profile,
      });
    });
  }
});
