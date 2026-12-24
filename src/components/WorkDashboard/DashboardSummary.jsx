import SummaryCard from "../SummaryCards";

export default function DashboardSummary({ counts, activeChip, onChipChange }) {
  const cards = [
    ["Overdue", counts.overdue, "Past due date", "red", "◷", "Overdue"],
    ["Blocked", counts.blocked, "Stopped work", "orange", "⬡", "Blocked"],
    ["Due today", counts.today, "Scheduled for today", "blue", "ⓘ", "Today"],
    ["Client review", counts.waiting, "Waiting on feedback", "purple", "◎", "Client review"],
  ];

  return (
    <div className="summary-grid">
      {cards.map(([title, count, subtitle, tone, icon, chip]) => (
        <SummaryCard
          key={title}
          title={title}
          value={count}
          note={subtitle}
          tone={tone}
          icon={icon}
          active={activeChip === chip}
          onClick={() => onChipChange(activeChip === chip ? "All" : chip)}
        />
      ))}
    </div>
  );
}
