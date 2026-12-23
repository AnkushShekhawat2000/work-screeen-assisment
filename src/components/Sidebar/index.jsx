import "./style.css";

const navigationItems = [ 
   "All work",
   "Shoots",
   "Post",
   "Deliveries"
];

const clients = [
  "Sunrise Foods",
  "Kestrel Motors",
  "Bloom Skincare",
  "Northwind Telecom",
  "Halo Jewellers",
];

function Sidebar({ activeItem, onNavigate }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        Workspace
      </div>

      <div className="sidebar-content">

        <div className="sidebar-section">
          <p className="sidebar-heading">
            PRODUCTION
          </p>

          <nav className="sidebar-nav">
            {navigationItems.map((item) => (
              <button
                key={item}
                 className={`nav-item ${
                  activeItem === item ? "active" : ""
                }`}
                onClick={() => onNavigate(item.label)}
              >               
                <span className="nav-count">
                  {item}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-heading">
            CLIENTS
          </p>

          <nav className="sidebar-nav">
            {clients.map((client) => (
              <button
                key={client}
                className={`nav-item ${
                  activeItem === client ? "active" : ""
                }`}
                onClick={() => onNavigate(client)}
              >
                <span>{client}</span>
              </button>
            ))}
          </nav>
        </div>

      </div>

      <div className="sidebar-footer">
        <p>All work across 5 clients</p>
      </div>

    </aside>
  );
}

export default Sidebar;