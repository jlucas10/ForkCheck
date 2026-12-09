import { useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';
import { useAuth0 } from 'react-native-auth0';

import { fetchMe, type Me } from './api';
import { config } from './config';

export default function HomeScreen() {
  const { authorize, clearSession, getCredentials, user, isLoading, error } = useAuth0();
  const [me, setMe] = useState<Me | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const login = async () => {
    try {
      // `audience` makes Auth0 issue a token for our API (not just an ID token).
      // `offline_access` lets the app renew the token without another sign-in.
      await authorize(
        { audience: config.auth0Audience, scope: 'openid profile email offline_access' },
        { customScheme: config.auth0Scheme },
      );
    } catch (e) {
      // User closing the login window also lands here; nothing to show.
      console.log('Login did not complete:', e instanceof Error ? e.message : e);
    }
  };

  const logout = async () => {
    setMe(null);
    setApiError(null);
    await clearSession({}, { customScheme: config.auth0Scheme });
  };

  const callMe = async () => {
    setApiError(null);
    try {
      const credentials = await getCredentials();
      if (!credentials?.accessToken) {
        throw new Error('No access token');
      }
      setMe(await fetchMe(credentials.accessToken));
    } catch (e) {
      setMe(null);
      setApiError(e instanceof Error ? e.message : 'Something went wrong');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ForkCheck</Text>
      <Text style={styles.tagline}>Know what you can eat.</Text>

      {!user && <Button title="Sign in" onPress={login} />}

      {user && (
        <>
          <Text style={styles.line}>Signed in as {user.email ?? user.sub}</Text>
          <Button title="Call API (/me)" onPress={callMe} />
          <Button title="Sign out" onPress={logout} />
        </>
      )}

      {me && (
        <Text style={styles.result}>
          API says: {me.sub}
          {'\n'}permissions: {me.permissions.length ? me.permissions.join(', ') : 'none'}
        </Text>
      )}
      {apiError && <Text style={styles.error}>{apiError}</Text>}
      {error && <Text style={styles.error}>{error.message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  title: { fontSize: 32, fontWeight: '700' },
  tagline: { fontSize: 16, color: '#555', marginBottom: 16 },
  line: { fontSize: 16 },
  result: { fontSize: 14, textAlign: 'center', marginTop: 8 },
  error: { fontSize: 14, color: '#b00020', textAlign: 'center' },
});
