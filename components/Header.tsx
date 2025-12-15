export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-mark" aria-hidden="true" />
        <span className="logo-text">Homelytics</span>
      </div>
      <nav className="header-right">
        <button className="ghost-link" type="button">
          Log in
        </button>
        <button className="primary-button" type="button">
          Sign up
        </button>
      </nav>
    </header>
  );
}


