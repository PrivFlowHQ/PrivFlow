const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  // Note: Metro defaults to binding 0.0.0.0 which allows device/emulator connections.
  // Restricting to 127.0.0.1 would break development on physical devices and emulators.
  // For production security, the bundled JS doesn't expose Metro - it's a dev-only server.
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
