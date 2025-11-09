// Mock react-native-biometrics for Jest tests
class MockReactNativeBiometrics {
  isSensorAvailable = jest.fn();
  simplePrompt = jest.fn();
  createKeys = jest.fn();
  biometricKeysExist = jest.fn();
  deleteKeys = jest.fn();
  createSignature = jest.fn();
}

export default MockReactNativeBiometrics;
