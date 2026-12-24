export default function ClientLoad({
  clientLoad,
  focusedClient,
  onFocusClient,
}) {
  return (
    <section className="client-load">
      <div className="section-title">
        <strong>Client load</strong>
        <small>Click a client to focus</small>
        <div className="client-load-legend" aria-label="Client load legend">
          <span><i className="legend-late" /> Late</span>
          <span><i className="legend-blocked" /> Blocked</span>
          <span><i className="legend-active" /> Active</span>
          <span><i className="legend-done" /> Done</span>
        </div>
        {focusedClient && (
          <button type="button" onClick={() => onFocusClient("")}>
            Clear focus
          </button>
        )}
      </div>

      <div className="client-grid">
        {clientLoad.map((client) => {
          const total =
            client.late + client.blocked + client.active + client.done;

          return (
            <button
              type="button"
              key={client.name}
              className={`client-item ${
                focusedClient === client.name ? "selected" : ""
              }`}
              onClick={() =>
                onFocusClient(
                  focusedClient === client.name ? "" : client.name
                )
              }
            >
              <div className="client-item-heading">
                <span>{client.name}</span>
                <small>{client.late}L · {client.blocked}B</small>
              </div>
              <div className="load-bar">
                <span
                  className="load-late"
                  style={{
                    width: total ? `${(client.late / total) * 100}%` : "0%",
                  }}
                />
                <span
                  className="load-blocked"
                  style={{
                    width: total ? `${(client.blocked / total) * 100}%` : "0%",
                  }}
                />
                <span
                  className="load-active"
                  style={{
                    width: total ? `${(client.active / total) * 100}%` : "0%",
                  }}
                />
                <span
                  className="load-done"
                  style={{
                    width: total ? `${(client.done / total) * 100}%` : "0%",
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
