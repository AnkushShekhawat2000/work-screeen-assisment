export const STATUSES = [
  "todo",
  "in_progress",
  "client_review",
  "blocked",
  "done",
];

export const PRIORITIES = ["urgent", "high", "normal", "low"];
export const VIEWS = ["Triage", "Client", "Owner", "Table"];
export const GROUPS = [
  "blocked",
  "overdue",
  "today",
  "waiting",
  "upcoming",
  "done",
];

export const getClientName = (client) => {
  if (!client) return "";
  if (typeof client === "string") return client;
  return client.name || "";
};

export const getBrands = (client) => {
  if (!client || typeof client !== "object") return [];
  return Array.isArray(client.brands) ? client.brands : [];
};

export const getText = (value) => {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (typeof value === "object") return value.name || "";
  return "";
};

export const formatDate = (date) => {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

export const getDaysDifference = (date, today) => {
  if (!date || !today) return 0;
  const due = new Date(`${date}T00:00:00`);
  const current = new Date(`${today}T00:00:00`);
  return Math.round((due - current) / 86400000);
};

export const getGroup = (item, today) => {
  if (item.status === "done") return "done";
  if (item.status === "blocked") return "blocked";

  const difference = getDaysDifference(item.due, today);
  if (difference < 0) return "overdue";
  if (difference === 0) return "today";
  if (item.status === "client_review") return "waiting";
  return "upcoming";
};

export const getStatusLabel = (status) =>
  getText(status).replaceAll("_", " ");

export const getOwnerNames = (owners, peopleMap) => {
  if (!Array.isArray(owners)) return [];
  return owners.map((initial) => peopleMap[initial]?.name || initial);
};
