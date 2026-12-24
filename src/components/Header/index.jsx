import "./style.css";

function Header({
  pageTitle,
  today,
  team,
  onTeamChange,
  darkMode,
  onToggleDarkMode,
}) {
  const formattedDate = today
    ? new Date(`${today}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <header className="header">
      <div className="header-left">
        <h2>{pageTitle}</h2>
        <span className="header-date">
          {formattedDate}
        </span>
      </div>

      <div className="header-title">
        Work Tracker
      </div>

      <div className="header-right">
      
        <button
          type="button"
          className="header-icon-button"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          {darkMode ? "☀" : "◐"}
        </button>
      </div>

    </header>
  );
}

export default Header;