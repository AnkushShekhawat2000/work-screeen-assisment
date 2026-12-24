import React, { useEffect, useMemo, useState } from "react";
import workData from "../../data/work-items.json";
import peopleData from "../../data/people-and-client.json";
import DashboardSummary from "./DashboardSummary";
import ClientLoad from "./ClientLoad";
import DashboardToolbar from "./DashboardToolbar";
import Table from "../common/TableView/Table";
import GroupSection from "../common/GroupViewTable/GroupSection";
import {
  GROUPS,
  STATUSES,
  getBrands,
  getClientName,
  getGroup,
  getText,
} from "../../utils/workDashboard";
import "./style.css";

export default function WorkDashboard({
  activeNavigation = "All work",
  onNavigationChange,
  items,
  onItemsChange,
  loadMode,
  onLoadModeChange,
  darkMode,
}) {
  const baseItems = Array.isArray(workData.items) ? workData.items : [];
  const setItems = onItemsChange;
  const today = workData.today;
  const [search, setSearch] = useState("");
  const [clientFilter, setClientFilter] = useState("All clients");
  const [ownerFilter, setOwnerFilter] = useState("All owners");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [typeFilter, setTypeFilter] = useState("All types");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [activeTab, setActiveTab] = useState("Triage");
  const [activeChip, setActiveChip] = useState("All");
  const [selectedIds, setSelectedIds] = useState([]);
  const [focusedClient, setFocusedClient] = useState("");
  const [navigationFilter, setNavigationFilter] = useState("All work");
  const [expanded, setExpanded] = useState({
    blocked: true,
    overdue: true,
    today: true,
    waiting: true,
    upcoming: false,
    done: false,
  });

  const clients = useMemo(
    () =>
      (peopleData.clients || [])
        .map((client) => ({
          name: getClientName(client),
          brands: getBrands(client),
        }))
        .filter((client) => client.name),
    []
  );
  const peopleMap = useMemo(
    () =>
      Object.fromEntries(
        (peopleData.people || []).map((person) => [
          person.initials,
          person,
        ])
      ),
    []
  );
  const owners = peopleData.people || [];

  useEffect(() => {
    if (activeTab === "Client" || activeTab === "Owner") {
      setClientFilter("All clients");
      setOwnerFilter("All owners");
      setFocusedClient("");
      if (activeNavigation !== "All work") {
        onNavigationChange?.("All work");
      }
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeNavigation === "All work") {
      setClientFilter("All clients");
      setFocusedClient("");
      setNavigationFilter("All work");
      return;
    }

    const selectedClient = clients.find(
      (client) => client.name === activeNavigation
    );

    if (selectedClient) {
      setClientFilter(selectedClient.name);
      setFocusedClient(selectedClient.name);
      setActiveChip("All");
      setNavigationFilter("All work");
      return;
    }

    setClientFilter("All clients");
    setFocusedClient("");
    setActiveChip("All");
    setNavigationFilter(activeNavigation);
  }, [activeNavigation, clients]);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const clientName = getClientName(item.client);
        const itemType = String(item.type || "").toLowerCase();
        const matchesNavigation =
          navigationFilter === "All work" ||
          (navigationFilter === "Shoots" &&
            itemType.includes("shoot")) ||
          (navigationFilter === "Post" &&
            (
              itemType.includes("thumbnail") ||
              itemType.includes("caption") ||
              itemType.includes("copy") ||
              itemType.includes("storyboard") ||
              itemType.includes("script") ||
              itemType.includes("edit") ||
              itemType.includes("cut") ||
              itemType.includes("colour") ||
              itemType.includes("color") ||
              itemType.includes("sound")
            )) ||
          (navigationFilter === "Deliveries" &&
            itemType.includes("delivery"));
        const searchable = [
          item.id,
          item.title,
          clientName,
          getText(item.brand),
          item.type,
          ...(item.owners || []),
        ]
          .join(" ")
          .toLowerCase();

        return (
          matchesNavigation &&
          searchable.includes(search.toLowerCase()) &&
          (clientFilter === "All clients" || clientName === clientFilter) &&
          (ownerFilter === "All owners" ||
            (item.owners || []).includes(ownerFilter)) &&
          (priorityFilter === "All priorities" ||
            item.priority === priorityFilter.toLowerCase()) &&
          (typeFilter === "All types" || item.type === typeFilter) &&
          (statusFilter === "All statuses" ||
            item.status === statusFilter) &&
          (!focusedClient || clientName === focusedClient)
        );
      }),
    [
      items,
      search,
      clientFilter,
      ownerFilter,
      priorityFilter,
      typeFilter,
      statusFilter,
      focusedClient,
      navigationFilter,
    ]
  );

  const counts = useMemo(() => {
    const result = {
      all: 0,
      blocked: 0,
      overdue: 0,
      today: 0,
      waiting: 0,
      upcoming: 0,
      done: 0,
      urgent: 0,
      actionNeeded: 0,
    };
    const scopedItems = items.filter((item) => {
      const itemType = String(item.type || "").toLowerCase();
      const matchesClient =
        !focusedClient || getClientName(item.client) === focusedClient;
      const matchesNavigation =
        navigationFilter === "All work" ||
        (navigationFilter === "Shoots" && itemType.includes("shoot")) ||
        (navigationFilter === "Post" &&
          (
            itemType.includes("thumbnail") ||
            itemType.includes("caption") ||
            itemType.includes("copy") ||
            itemType.includes("storyboard") ||
            itemType.includes("script") ||
            itemType.includes("edit") ||
            itemType.includes("cut") ||
            itemType.includes("colour") ||
            itemType.includes("color") ||
            itemType.includes("sound")
          )) ||
        (navigationFilter === "Deliveries" &&
          itemType.includes("delivery"));
      return matchesClient && matchesNavigation;
    });

    result.all = scopedItems.length;
    scopedItems.forEach((item) => {
      result[getGroup(item, today)]++;
      if (item.priority === "urgent" && item.status !== "done") {
        result.urgent++;
      }
      if (item.status !== "done" && item.status !== "blocked") {
        result.actionNeeded++;
      }
    });
    return result;
  }, [items, today, focusedClient, navigationFilter]);

  const clientLoad = useMemo(
    () =>
      clients.map((client) => {
        const clientItems = items.filter(
          (item) => getClientName(item.client) === client.name
        );
        return {
          ...client,
          late: clientItems.filter(
            (item) => getGroup(item, today) === "overdue"
          ).length,
          blocked: clientItems.filter((item) => item.status === "blocked")
            .length,
          active: clientItems.filter(
            (item) =>
              !["done", "blocked"].includes(item.status) &&
              getGroup(item, today) !== "overdue"
          ).length,
          done: clientItems.filter((item) => item.status === "done").length,
        };
      }),
    [clients, items, today]
  );

  const chips = [
    { name: "All", count: counts.all },
    { name: "Action needed", count: counts.actionNeeded },
    { name: "Overdue", count: counts.overdue },
    { name: "Blocked", count: counts.blocked },
    { name: "Today", count: counts.today },
    { name: "Client review", count: counts.waiting },
    { name: "Urgent", count: counts.urgent },
    { name: "Done", count: counts.done },
  ];

  const chipFilteredItems = useMemo(() => {
    switch (activeChip) {
      case "Action needed":
        return filteredItems.filter(
          (item) => !["done", "blocked"].includes(item.status)
        );
      case "Overdue":
        return filteredItems.filter(
          (item) => getGroup(item, today) === "overdue"
        );
      case "Blocked":
        return filteredItems.filter((item) => item.status === "blocked");
      case "Today":
        return filteredItems.filter(
          (item) => getGroup(item, today) === "today"
        );
      case "Client review":
        return filteredItems.filter(
          (item) => item.status === "client_review"
        );
      case "Urgent":
        return filteredItems.filter(
          (item) => item.priority === "urgent" && item.status !== "done"
        );
      case "Done":
        return filteredItems.filter((item) => item.status === "done");
      default:
        return filteredItems;
    }
  }, [activeChip, filteredItems, today]);

  const groupedItems = useMemo(() => {
    const result = {};
    GROUPS.forEach((group) => {
      result[group] = chipFilteredItems.filter(
        (item) => getGroup(item, today) === group
      );
    });
    return result;
  }, [chipFilteredItems, today]);

  const toggleSelection = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id]
    );
  };
  const toggleAll = () => {
    const visibleIds = chipFilteredItems.map((item) => item.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));
    setSelectedIds((previous) =>
      allSelected
        ? previous.filter((id) => !visibleIds.includes(id))
        : [...new Set([...previous, ...visibleIds])]
    );
  };
  const bulkComplete = () => {
    setItems((previous) =>
      previous.map((item) =>
        selectedIds.includes(item.id) ? { ...item, status: "done" } : item
      )
    );
    setSelectedIds([]);
  };
  const changeStatus = (id, status) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };
  const changeLoadMode = (mode) => {
    setSelectedIds([]);
    setActiveChip("All");
    onLoadModeChange?.(mode);
  };
  const handleFilterChange = (name, value) => {
    const setters = {
      client: setClientFilter,
      owner: setOwnerFilter,
      priority: setPriorityFilter,
      type: setTypeFilter,
      status: setStatusFilter,
    };
    setters[name]?.(value);

    if (name === "client") {
      if (value === "All clients") {
        setFocusedClient("");
        onNavigationChange?.("All work");
      } else {
        setFocusedClient(value);
        onNavigationChange?.(value);
      }
    }
  };

  const resetFilters = () => {
    setSearch("");
    setClientFilter("All clients");
    setOwnerFilter("All owners");
    setPriorityFilter("All priorities");
    setTypeFilter("All types");
    setStatusFilter("All statuses");
    setActiveChip("All");
    setFocusedClient("");
    setNavigationFilter("All work");
    onNavigationChange?.("All work");
  };

  const types = [
    ...new Set(items.map((item) => getText(item.type)).filter(Boolean)),
  ];
  const groupTitles = {
    blocked: "Blocked",
    overdue: "Overdue",
    today: "Due today",
    waiting: "Waiting on client",
    upcoming: "Coming up",
    done: "Done",
  };
  const groupDescriptions = {
    blocked: "Stopped until a dependency or decision clears",
    overdue: "Past due date — oldest first",
    today: "Scheduled for today",
    waiting: "With client for feedback or approval",
    upcoming: "Active work due after today",
    done: "Completed items",
  };

  const renderGroup = (group) => (
    <GroupSection
      key={group}
      items={groupedItems[group] || []}
      expanded={expanded[group]}
      title={groupTitles[group]}
      description={groupDescriptions[group]}
      onToggle={() =>
        setExpanded((previous) => ({
          ...previous,
          [group]: !previous[group],
        }))
      }
      today={today}
      peopleMap={peopleMap}
      selectedIds={selectedIds}
      onToggleSelection={toggleSelection}
      onChangeStatus={changeStatus}
    />
  );

  return (
    <main className={`work-dashboard${darkMode ? " dark" : ""}`}>
      <div className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <h1>{focusedClient || navigationFilter || "All work"}</h1>
            <p>
              <strong>{counts.all} items</strong>
              <span className="header-count header-late">
                {counts.overdue} late or overdue
              </span>
              <span className="header-count header-blocked">
                {counts.blocked} blocked
              </span>
              <span className="header-count header-open">
                {counts.all - counts.done} open
              </span>
              <span className="header-count header-done">
                {counts.done} done
              </span>
            </p>
          </div>
          <div className="load-switch" aria-label="Data load size">
            <button
              type="button"
              className={loadMode === "normal" ? "active" : ""}
              onClick={() => changeLoadMode("normal")}
            >
              Normal ({baseItems.length})
            </button>
            <button
              type="button"
              className={loadMode === "empty" ? "active" : ""}
              onClick={() => changeLoadMode("empty")}
            >
              Empty (0)
            </button>
            <button
              type="button"
              className={loadMode === "large" ? "active" : ""}
              onClick={() => changeLoadMode("large")}
            >
              5x Load ({baseItems.length * 5})
            </button>
          </div>
        </div>

        <DashboardSummary
          counts={counts}
          activeChip={activeChip}
          onChipChange={setActiveChip}
        />
        <ClientLoad
          clientLoad={clientLoad}
          focusedClient={focusedClient}
          onFocusClient={(clientName) => {
            if (!clientName) {
              setFocusedClient("");
              setClientFilter("All clients");
              onNavigationChange?.("All work");
              return;
            }

            setFocusedClient(clientName);
            setClientFilter(clientName);
            onNavigationChange?.(clientName);
          }}
        />
        <DashboardToolbar
          search={search}
          onSearchChange={setSearch}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          chips={chips}
          activeChip={activeChip}
          onChipChange={setActiveChip}
          filters={{
            clientFilter,
            ownerFilter,
            priorityFilter,
            typeFilter,
            statusFilter,
          }}
          clients={clients}
          owners={owners}
          types={types}
          statuses={STATUSES}
          onFilterChange={handleFilterChange}
          onResetFilters={resetFilters}
          filteredCount={chipFilteredItems.length}
          totalCount={items.length}
        />

        {focusedClient && (
          <div className="brand-info">
            <strong>{focusedClient}</strong>
            <span>
              Brands:{" "}
              {clients.find((client) => client.name === focusedClient)
                ?.brands.join(", ") || "No brands"}
            </span>
          </div>
        )}

        {selectedIds.length > 0 && (
          <div className="bulk-toolbar">
            <span>{selectedIds.length} selected</span>
            <button type="button" onClick={bulkComplete}>
              Mark complete
            </button>
            <button type="button" onClick={() => setSelectedIds([])}>
              Clear selection
            </button>
          </div>
        )}

        {activeTab === "Triage" && (
          <div className="work-groups">
            {GROUPS.filter(
              (group) => group !== "upcoming" && group !== "done"
            ).map(renderGroup)}
            {renderGroup("upcoming")}
            {renderGroup("done")}
          </div>
        )}

        {activeTab === "Table" && (
          <div className="work-group">
            <Table
              items={chipFilteredItems}
              today={today}
              peopleMap={peopleMap}
              selectedIds={selectedIds}
              onToggleSelection={toggleSelection}
              onToggleAll={toggleAll}
              onChangeStatus={changeStatus}
            />
          </div>
        )}

        {activeTab === "Client" &&
          clients.map((client) => {
            if (
              clientFilter !== "All clients" &&
              clientFilter !== client.name
            ) {
              return null;
            }
            const clientItems = chipFilteredItems.filter(
              (item) => getClientName(item.client) === client.name
            );
            if (!clientItems.length) return null;
            return (
              <section className="work-group" key={client.name}>
                <div className="group-header">
                  <strong>{client.name}</strong>
                  <span>{clientItems.length}</span>
                  <small>{client.brands.join(" · ")}</small>
                </div>
                <Table
                  items={clientItems}
                  today={today}
                  peopleMap={peopleMap}
                  selectedIds={selectedIds}
                  onToggleSelection={toggleSelection}
                  onChangeStatus={changeStatus}
                  showHeader={false}
                />
              </section>
            );
          })}

        {activeTab === "Owner" &&
          owners.map((person) => {
            if (
              ownerFilter !== "All owners" &&
              ownerFilter !== person.initials
            ) {
              return null;
            }
            const ownerItems = chipFilteredItems.filter((item) =>
              (item.owners || []).includes(person.initials)
            );
            if (!ownerItems.length) return null;
            return (
              <section className="work-group" key={person.initials}>
                <div className="group-header">
                  <strong>{person.name}</strong>
                  <span>{ownerItems.length}</span>
                  <small>{person.role}</small>
                </div>
                <Table
                  items={ownerItems}
                  today={today}
                  peopleMap={peopleMap}
                  selectedIds={selectedIds}
                  onToggleSelection={toggleSelection}
                  onChangeStatus={changeStatus}
                  showHeader={false}
                />
              </section>
            );
          })}

        {chipFilteredItems.length === 0 && (
          <div className="empty-state">
            <h3>No work found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>
    </main>
  );
}
