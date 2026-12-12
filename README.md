# tesorero-web frontend

React + Vite frontend with an AWS Amplify Gen 2 backend scaffold.

## Authentication configuration

The frontend authenticates directly against the existing Amazon Cognito User Pool used by the legacy Vue application. It does not provision a new User Pool.

1. Copy `.env.example` to `.env.local`.
2. Confirm the values in `.env.local` match the intended Cognito User Pool and App Client.
3. Install dependencies with `npm ci`.
4. Start the local development server with `npm run dev`.

The Cognito identifiers are public application configuration, not credentials. Do not put AWS access keys, client secrets, or other secrets in Vite environment variables; `VITE_*` values are included in the browser bundle.

## Current implementation

- Amplify JavaScript v6 configured for email sign-in against the existing User Pool.
- Amplify UI React `Authenticator`, with self-service sign-up hidden to match the Vue login screen.
- The existing Fresnos logo and email placeholder are retained.
- A basic authenticated Welcome page and an Entities placeholder are included.
- `amplify/backend.ts` remains an Amplify Gen 2 backend entry point, currently with no resources, so it will not create a second Cognito User Pool.

## Important deployment notes

- No AWS resources are created or changed by `npm run dev` or `npm run build`.
- Before production, verify the Cognito App Client's authentication flows and any OAuth/callback settings. A separate App Client for the React application may be preferable.
- The backend API endpoint and route contracts are intentionally not configured yet. Coordinate those with the backend project before adding API calls.
