import { useState } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import LoginHeader from './components/LoginHeader';
import Entities from './pages/Entities';
import Welcome from './pages/Welcome';
import './App.css';

const signInFormFields = {
  signIn: {
    username: {
      labelHidden: true,
      placeholder: 'Enter Your Email Here',
      isRequired: true,
      label: '',
    },
  },
};

function AuthenticatedApp({ user, signOut }) {
  const [currentPage, setCurrentPage] = useState('welcome');

  return (
    <>
      {currentPage === 'welcome' ? (
        <Welcome
          user={user}
          onSignOut={signOut}
          onNavigate={setCurrentPage}
        />
      ) : (
        <>
          <header className="app-header">
            <div className="app-brand">
              <img src="/fresnos-logo.png" alt="Los Fresnos Pedregal" />
              <span>tesorero-web</span>
            </div>
            <button className="button button-secondary" onClick={signOut}>
              Sign out
            </button>
          </header>
          <Entities onBack={() => setCurrentPage('welcome')} />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Authenticator
      initialState="signIn"
      hideSignUp
      loginMechanisms={['email']}
      formFields={signInFormFields}
      components={{ Header: LoginHeader }}
    >
      {({ user, signOut }) => (
        <AuthenticatedApp user={user} signOut={signOut} />
      )}
    </Authenticator>
  );
}
