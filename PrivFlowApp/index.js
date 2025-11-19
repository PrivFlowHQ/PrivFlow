/**
 * @format
 */

// Ensure crypto.getRandomValues is available for Realm/BSON/ObjectId, etc.
import 'react-native-get-random-values';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
