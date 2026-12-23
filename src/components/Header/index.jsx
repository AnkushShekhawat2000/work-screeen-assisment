import "./style.css";

function Header({ pageTitle }) {
  return (
    <header className="header">

      <div className="header-left">
        <h2>{pageTitle}</h2>

        <span className="header-date">
          Fri, Nov 20
        </span>
      </div>

      <div className="header-right">
        <span className="workspace-label">
          Production Workspace
        </span>
      </div>

    </header>
  );
}

export default Header;