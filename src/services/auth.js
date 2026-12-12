import { fetchAuthSession } from 'aws-amplify/auth';

/**
 * Returns the current Cognito ID token for API Gateway requests that are
 * configured to accept User Pool ID tokens. Confirm the backend authorizer's
 * expected token type before using this in API calls.
 */
export async function getCurrentIdToken() {
  const session = await fetchAuthSession();
  return session.tokens?.idToken?.toString() ?? null;
}
