const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  server: {
    // SECURITY: Bind Metro to localhost only to reduce exposure surface
    host: '127.0.0.1',
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
