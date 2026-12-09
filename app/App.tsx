import { StatusBar } from 'expo-status-bar';
import { Auth0Provider } from 'react-native-auth0';

import { config } from './src/config';
import HomeScreen from './src/HomeScreen';

export default function App() {
  return (
    <Auth0Provider domain={config.auth0Domain} clientId={config.auth0ClientId}>
      <HomeScreen />
      <StatusBar style="auto" />
    </Auth0Provider>
  );
}
