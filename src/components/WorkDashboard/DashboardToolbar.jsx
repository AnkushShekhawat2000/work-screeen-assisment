import { VIEWS } from "../../utils/workDashboard";

export default function DashboardToolbar({
  search,
  onSearchChange,
  activeTab,
  onTabChange,
  chips,
  activeChip,
  onChipChange,
  filters,
  clients,
  owners,
  types,
  statuses,
  onFilterChange,
  onResetFilters,
  filteredCount,
  totalCount,
}) {
  return (
    <>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search job, ID, client, brand, or owner..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <div className="view-switch">
          {VIEWS.map((view) => (
            <button
              type="button"
              key={view}
              className={activeTab === view ? "active" : ""}
              onClick={() => onTabChange(view)}
            >
              {view}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-chips">
        {chips.map((chip) => (
          <button
            type="button"
            key={chip.name}
            className={activeChip === chip.name ? "active" : ""}
            onClick={() => onChipChange(chip.name)}
          >
            {chip.name} {chip.count}
          </button>
        ))}
      </div>

      <div className="filters">
        <select
          value={filters.clientFilter}
          onChange={(event) => onFilterChange("client", event.target.value)}
        >
          <option>All clients</option>
          {clients.map((client) => (
            <option key={client.name} value={client.name}>
              {client.name}
            </option>
          ))}
        </select>

        <select
          value={filters.ownerFilter}
          onChange={(event) => onFilterChange("owner", event.target.value)}
        >
          <option>All owners</option>
          {owners.map((person) => (
            <option key={person.initials} value={person.initials}>
              {person.name}
            </option>
          ))}
        </select>

        <select
          value={filters.priorityFilter}
          onChange={(event) => onFilterChange("priority", event.target.value)}
        >
          <option>All priorities</option>
          {["urgent", "high", "normal", "low"].map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>

        <select
          value={filters.typeFilter}
          onChange={(event) => onFilterChange("type", event.target.value)}
        >
          <option>All types</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        <select
          value={filters.statusFilter}
          onChange={(event) => onFilterChange("status", event.target.value)}
        >
          <option>All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-footer">
        <span>
          Showing <strong>{filteredCount}</strong> of {totalCount}
        </span>
        <button type="button" onClick={onResetFilters}>
          Reset filters
        </button>
      </div>
    </>
  );
}
