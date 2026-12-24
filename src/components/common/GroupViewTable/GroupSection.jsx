import Table from "../TableView/Table";

export default function GroupSection({
  items,
  expanded,
  title,
  description,
  onToggle,
  today,
  peopleMap,
  selectedIds,
  onToggleSelection,
  onChangeStatus,
}) {
  if (!items.length) return null;
  const tone = String(title).toLowerCase().replace(/\s+/g, "-");

  return (
    <section className={`work-group group-${tone}`}>
      <div className="group-header" onClick={onToggle}>
        <button type="button" aria-label={`${expanded ? "Collapse" : "Expand"} ${title}`}>
          {expanded ? "⌄" : "›"}
        </button>
        <strong>{title}</strong>
        <span>{items.length}</span>
        <small>{description}</small>
        <span className="collapse-label">
          {expanded ? "Collapse" : "Expand"}
        </span>
      </div>
      {expanded && (
        <Table
          items={items}
          today={today}
          peopleMap={peopleMap}
          selectedIds={selectedIds}
          onToggleSelection={onToggleSelection}
          onChangeStatus={onChangeStatus}
          showHeader={false}
        />
      )}
    </section>
  );
}