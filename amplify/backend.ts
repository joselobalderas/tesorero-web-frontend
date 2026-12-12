import { defineBackend } from '@aws-amplify/backend';

// Keep this project on Amplify Gen 2 without provisioning a second Cognito
// User Pool. The frontend connects directly to the existing User Pool using
// the VITE_COGNITO_* settings in its environment.
defineBackend({});
