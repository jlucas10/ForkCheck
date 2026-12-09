import { config } from './config';

// Mirrors the API's TokenClaims model (api/app/auth.py).
export type Me = {
  sub: string;
  permissions: string[];
};

// Calls GET /me with the user's access token. Throws if the API says no.
export async function fetchMe(accessToken: string): Promise<Me> {
  const response = await fetch(`${config.apiUrl}/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) {
    throw new Error(`API returned ${response.status}`);
  }
  return (await response.json()) as Me;
}
