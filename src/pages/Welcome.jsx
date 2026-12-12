export default function Welcome({ user, onSignOut, onNavigate }) {
  return (
    <div className="application-shell">
      <header className="app-header">
        <div className="app-brand">
          <img src="/fresnos-logo.png" alt="Los Fresnos Pedregal" />
          <span>tesorero-web</span>
        </div>
        <div className="app-user">
          <span>{user?.signInDetails?.loginId ?? user?.username}</span>
          <button className="button button-secondary" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <main className="page-content">
        <p className="eyebrow">TREASURER PORTAL</p>
        <h1>Welcome</h1>
        <p className="page-description">
          Your financial administration workspace.
        </p>

        <section className="welcome-card">
          <div>
            <h2>Entities</h2>
            <p>
              Manage tenants and outside parties associated with your
              transactions.
            </p>
          </div>
          <button
            className="button button-primary"
            onClick={() => onNavigate('entities')}
          >
            Open entities
          </button>
        </section>
      </main>
    </div>
  );
}
