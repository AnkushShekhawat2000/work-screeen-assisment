import {
  formatDate,
  getClientName,
  getDaysDifference,
  getOwnerNames,
  getStatusLabel,
  getText,
  STATUSES,
} from "../../../utils/workDashboard";

export function WorkTableRow({
  item,
  today,
  peopleMap,
  selected,
  onToggleSelection,
  onChangeStatus,
}) {
  const ownerNames = getOwnerNames(item.owners, peopleMap);
  const difference = getDaysDifference(item.due, today);
  const dueTone =
    item.status === "done"
      ? "done"
      : item.status === "blocked"
      ? "blocked"
      : item.status === "client_review"
      ? "review"
      : difference < 0
      ? "late"
      : difference === 0
      ? "today"
      : "upcoming";

  return (
    <tr>
      <td>
        <input
          type="checkbox"
          className={item.status === "done" ? "completed-checkbox" : ""}
          checked={item.status === "done" || selected}
          onChange={() => onToggleSelection(item.id)}
        />
      </td>
      <td>
        <div className={`work-due due-${dueTone}`}>
          <span>
            {item.status === "done"
              ? "Completed"
              : difference < 0
              ? `${Math.abs(difference)}d late`
              : difference === 0
              ? "Due today"
              : `In ${difference}d`}
          </span>
          <small>{formatDate(item.due)}</small>
        </div>
      </td>
      <td>
        <strong>{getText(item.title)}</strong>
        <small className="work-meta">
          {getText(item.id)} · {getClientName(item.client)} /{" "}
          {getText(item.brand)} · {getText(item.type)}
        </small>
      </td>
      <td>
        <select
          className={`status status-${item.status}`}
          value={item.status}
          onChange={(event) => onChangeStatus(item.id, event.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {getStatusLabel(status)}
            </option>
          ))}
        </select>
      </td>
      <td>
        <span className={`priority priority-${item.priority}`}>
          {getText(item.priority)}
        </span>
      </td>
      <td title={ownerNames.join(", ")}>
        <span className="owner-chips">
          {(item.owners || []).map((owner) => (
            <span className="owner-chip" key={owner}>{owner}</span>
          ))}
        </span>
      </td>
    </tr>
  );
}

export default function Table({
  items,
  today,
  peopleMap,
  selectedIds,
  onToggleSelection,
  onToggleAll,
  onChangeStatus,
  showHeader = true,
}) {
  const allSelected =
    items.length > 0 && items.every((item) => selectedIds.includes(item.id));

  return (
    <div className="table-scroll">
      <table className="work-table">
        {showHeader && (
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  onChange={onToggleAll}
                  checked={allSelected}
                />
              </th>
              <th>Due</th>
              <th>Work item</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Owners</th>
            </tr>
          </thead>
        )}
        <tbody>
          {items.map((item) => (
            <WorkTableRow
              key={item.id}
              item={item}
              today={today}
              peopleMap={peopleMap}
              selected={selectedIds.includes(item.id)}
              onToggleSelection={onToggleSelection}
              onChangeStatus={onChangeStatus}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
