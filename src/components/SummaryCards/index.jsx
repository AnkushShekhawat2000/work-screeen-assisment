const SummaryCard = ({ title, value, note, tone, icon, onClick, active }) => {
  const toneClass = tone === "amber" ? "orange" : tone;

  return (
    <button
      type="button"
      className={`summary-card tone-${tone}${active ? " active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      <div>
        <span>{title}</span>
        {icon && <b>{icon}</b>}
      </div>
      <strong className={toneClass}>{value}</strong>
      <small>{note}</small>
    </button>
  );
}

export default SummaryCard
