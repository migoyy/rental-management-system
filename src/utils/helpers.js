// ─── helpers.js ───────────────────────────────────────────────────────────────

export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric", month: "short", day: "numeric",
  });
};

export const formatTime = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleTimeString("en-PH", {
    hour: "2-digit", minute: "2-digit",
  });
};

export const formatDateTime = (dateStr) =>
  `${formatDate(dateStr)} ${formatTime(dateStr)}`;

export const getInitials = (name) =>
  name?.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "?";

export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

export const workspaceTypeLabel = (type) =>
  ({
    pc:           "PC",
    seat:         "Seat",
    shared_table: "Shared Table",
    private_room: "Private Room",
    meeting_room: "Meeting Room",
  }[type] || type);

export const workspaceTypeIcon = (type) =>
  ({
    pc:           "Monitor",
    seat:         "Armchair",
    shared_table: "Table2",
    private_room: "Lock",
    meeting_room: "Presentation",
  }[type] || "Package");

export const statusColor = (status) =>
  ({
    available: "emerald",
    occupied:  "blue",
    reserved:  "amber",
    paid:      "emerald",
    pending:   "amber",
    overdue:   "red",
    active:    "emerald",
    inactive:  "slate",
  }[status] || "slate");
