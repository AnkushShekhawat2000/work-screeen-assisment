import "./style.css";
import workData from "../../data/work-items.json";
import { getGroup } from "../../utils/workDashboard";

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

function Sidebar({ activeItem, onNavigate, items: suppliedItems, today }) {
  const items = Array.isArray(suppliedItems)
    ? suppliedItems
    : Array.isArray(workData.items)
      ? workData.items
      : [];
  const currentToday = today || workData.today;

  const getNavigationItems = (navigation) =>
    items.filter((item) => {
      if (navigation === "All work") return true;
      const type = String(item.type || "").toLowerCase();
      if (navigation === "Shoots") return type.includes("shoot");
      if (navigation === "Deliveries") return type.includes("delivery");
      return (
        type.includes("thumbnail") ||
        type.includes("caption") ||
        type.includes("copy") ||
        type.includes("storyboard") ||
        type.includes("script") ||
        type.includes("edit") ||
        type.includes("cut") ||
        type.includes("colour") ||
        type.includes("color") ||
        type.includes("sound")
      );
    });

  const getStatusCounts = (scopedItems) => ({
    late: scopedItems.filter(
      (item) =>
        item.status !== "done" &&
        getGroup(item, currentToday) === "overdue"
    ).length,
    blocked: scopedItems.filter((item) => item.status === "blocked").length,
  });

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
            {navigationItems.map((item) => {
              const scopedItems = getNavigationItems(item);
              const counts = getStatusCounts(scopedItems);
              const totalCount = scopedItems.length;
              return (
                <button
                  key={item}
                  className={`nav-item ${
                    activeItem === item ? "active" : ""
                  }`}
                  onClick={() => onNavigate(item)}
                  title={`${counts.late} overdue, ${counts.blocked} blocked`}
                >
                  <span>{item}</span>
                  <span className="nav-status-counts">
                    <span className="nav-late-count" title={`${counts.late} overdue`}>
                      {counts.late + counts.blocked} !
                    </span>
                    <span className="nav-total-count">{totalCount}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-heading">
            CLIENTS
          </p>

          <nav className="sidebar-nav">
            {clients.map((client) => (
              (() => {
                const clientItems = items.filter(
                  (item) => item.client === client
                );
                const counts = getStatusCounts(clientItems);

                return (
                  <button
                    key={client}
                    className={`nav-item ${
                      activeItem === client ? "active" : ""
                    }`}
                    onClick={() => onNavigate(client)}
                    title={`${counts.late} overdue, ${counts.blocked} blocked`}
                  >
                    <span>{client}</span>
                    <span className="nav-status-counts">
                      <span className="nav-late-count" title={`${counts.late} overdue`}>
                         {counts.late + counts.blocked} !
                      </span>
                      <span className="nav-total-count">{clientItems.length}</span>
                    </span>
                  </button>
                );
              })()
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