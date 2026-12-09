// Settings come from EXPO_PUBLIC_* environment variables. Expo copies these into
// the app at build time, so never put a secret in one: anyone can read them.
// Set them in app/.env.local (git ignores it). See app/.env.example.

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing ${name}. Copy .env.example to .env.local and fill it in.`);
  }
  return value;
}

export const config = {
  apiUrl: required('EXPO_PUBLIC_API_URL', process.env.EXPO_PUBLIC_API_URL),
  auth0Domain: required('EXPO_PUBLIC_AUTH0_DOMAIN', process.env.EXPO_PUBLIC_AUTH0_DOMAIN),
  auth0ClientId: required('EXPO_PUBLIC_AUTH0_CLIENT_ID', process.env.EXPO_PUBLIC_AUTH0_CLIENT_ID),
  auth0Audience: required('EXPO_PUBLIC_AUTH0_AUDIENCE', process.env.EXPO_PUBLIC_AUTH0_AUDIENCE),
  // Must match "customScheme" in app.json.
  auth0Scheme: 'forkcheck',
};
