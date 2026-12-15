/**
 * Shared CDP Network.emulateNetworkConditions profiles for Playwright and Cypress.
 * Uses Chrome DevTools "Slow 3G" throttling preset (500 kbps down/up, 400 ms RTT).
 */
const NETWORK_PROFILES = {
  slow3g: {
    offline: false,
    latency: 400,
    downloadThroughput: Math.floor((500 * 1024) / 8),
    uploadThroughput: Math.floor((500 * 1024) / 8),
    connectionType: 'cellular3g',
  },
};

function getNetworkProfile(profileName) {
  const key = (profileName || 'normal').toLowerCase().trim();
  if (!key || key === 'normal' || key === 'none') {
    return null;
  }
  const profile = NETWORK_PROFILES[key];
  if (!profile) {
    throw new Error(
      `Unknown NETWORK_PROFILE "${profileName}". Supported values: normal, ${Object.keys(NETWORK_PROFILES).join(', ')}`
    );
  }
  return profile;
}

module.exports = {
  NETWORK_PROFILES,
  getNetworkProfile,
};
