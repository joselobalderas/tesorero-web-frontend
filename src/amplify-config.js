import { Amplify } from 'aws-amplify';

const userPoolId = import.meta.env.VITE_COGNITO_USER_POOL_ID;
const userPoolClientId = import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID;

if (!userPoolId || !userPoolClientId) {
  throw new Error(
    'Missing Cognito configuration. Set VITE_COGNITO_USER_POOL_ID and ' +
      'VITE_COGNITO_USER_POOL_CLIENT_ID in your .env.local file.',
  );
}

// Connect the React application to the existing Cognito User Pool.
// No new User Pool or Identity Pool is created by this configuration.
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId,
      userPoolClientId,
      loginWith: {
        email: true,
      },
    },
  },
});
