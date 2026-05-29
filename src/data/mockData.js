// ─── mockData.js ─────────────────────────────────────────────────────────────
// All dummy data used while the Laravel backend is not yet connected.
// Replace these with real API responses by updating the *Api.js files.

export const mockUser = {
  id: 1,
  name: "Adrian Santos",
  email: "admin@workspacehub.com",
  role: "owner",
  avatar: null,
  permissions: [
    "manage_users",
    "manage_workspaces",
    "view_reports",
    "manage_billing",
    "manage_settings",
  ],
};

export const mockWorkspaces = [
  { id: 1,  name: "PC-01",      type: "pc",           status: "occupied",   rate: 30,  specs: "i7 / 16GB / RTX 3060",             location: "Zone A" },
  { id: 2,  name: "PC-02",      type: "pc",           status: "available",  rate: 30,  specs: "i5 / 8GB / GTX 1660",              location: "Zone A" },
  { id: 3,  name: "PC-03",      type: "pc",           status: "available",  rate: 30,  specs: "i7 / 16GB / RTX 3060",             location: "Zone A" },
  { id: 4,  name: "PC-04",      type: "pc",           status: "reserved",   rate: 30,  specs: "i5 / 8GB / GTX 1660",              location: "Zone A" },
  { id: 5,  name: "PC-05",      type: "pc",           status: "occupied",   rate: 30,  specs: "Ryzen 7 / 32GB / RX 6800",         location: "Zone B" },
  { id: 6,  name: "PC-06",      type: "pc",           status: "available",  rate: 30,  specs: "i7 / 16GB / RTX 3060",             location: "Zone B" },
  { id: 7,  name: "Seat-01",    type: "seat",         status: "available",  rate: 15,  specs: "Ergonomic Chair + Desk",           location: "Open Area" },
  { id: 8,  name: "Seat-02",    type: "seat",         status: "occupied",   rate: 15,  specs: "Ergonomic Chair + Desk",           location: "Open Area" },
  { id: 9,  name: "Seat-03",    type: "seat",         status: "available",  rate: 15,  specs: "Standing Desk",                    location: "Open Area" },
  { id: 10, name: "Table-A",    type: "shared_table", status: "available",  rate: 20,  specs: "6-person Shared Table",            location: "Collab Zone" },
  { id: 11, name: "Table-B",    type: "shared_table", status: "occupied",   rate: 20,  specs: "4-person Shared Table",            location: "Collab Zone" },
  { id: 12, name: "Room-A",     type: "private_room", status: "occupied",   rate: 150, specs: "4-person Private Room + TV",       location: "Private Wing" },
  { id: 13, name: "Room-B",     type: "private_room", status: "available",  rate: 150, specs: "2-person Focus Room",              location: "Private Wing" },
  { id: 14, name: "Meeting-01", type: "meeting_room", status: "reserved",   rate: 300, specs: "10-person Board Room + Projector", location: "Conference" },
  { id: 15, name: "Meeting-02", type: "meeting_room", status: "available",  rate: 200, specs: "6-person Meeting Room + Screen",   location: "Conference" },
];

export const mockCustomers = [
  { id: 1, name: "Marcus Rivera", email: "marcus@email.com", phone: "0917-123-4567", totalVisits: 24, totalSpent: 4320, lastVisit: "Jan 22, 2025", status: "active" },
  { id: 2, name: "Leah Tan",      email: "leah@email.com",   phone: "0918-234-5678", totalVisits: 8,  totalSpent: 960,  lastVisit: "Jan 21, 2025", status: "active" },
  { id: 3, name: "Carlo Mendoza", email: "carlo@email.com",  phone: "0919-345-6789", totalVisits: 15, totalSpent: 2250, lastVisit: "Jan 20, 2025", status: "active" },
  { id: 4, name: "Sofia Reyes",   email: "sofia@email.com",  phone: "0920-456-7890", totalVisits: 3,  totalSpent: 450,  lastVisit: "Jan 18, 2025", status: "inactive" },
  { id: 5, name: "Ben Torres",    email: "ben@email.com",    phone: "0921-567-8901", totalVisits: 31, totalSpent: 6200, lastVisit: "Jan 22, 2025", status: "active" },
  { id: 6, name: "Dana Cruz",     email: "dana@email.com",   phone: "0922-678-9012", totalVisits: 5,  totalSpent: 750,  lastVisit: "Jan 15, 2025", status: "active" },
];

export const mockActiveSessions = [
  { id: 1, customerName: "Marcus Rivera", workspaceName: "PC-01",   type: "pc",           startTime: new Date(Date.now() - 2 * 3600000 - 15 * 60000).toISOString(), rate: 30,  addons: [{ id: 1, name: "Snacks Combo",   price: 45 }] },
  { id: 2, customerName: "Leah Tan",      workspaceName: "Seat-02", type: "seat",         startTime: new Date(Date.now() - 1 * 3600000 - 30 * 60000).toISOString(), rate: 15,  addons: [] },
  { id: 3, customerName: "Ben Torres",    workspaceName: "PC-05",   type: "pc",           startTime: new Date(Date.now() - 3 * 3600000).toISOString(),               rate: 30,  addons: [{ id: 2, name: "Drinks Package", price: 60 }] },
  { id: 4, customerName: "Carlo Mendoza", workspaceName: "Room-A",  type: "private_room", startTime: new Date(Date.now() - 0.75 * 3600000).toISOString(),            rate: 150, addons: [] },
  { id: 5, customerName: "Dana Cruz",     workspaceName: "Table-B", type: "shared_table", startTime: new Date(Date.now() - 2.5 * 3600000).toISOString(),             rate: 20,  addons: [{ id: 3, name: "Coffee Bundle",  price: 35 }] },
];

export const mockBillingHistory = [
  { id: 1, invoiceNo: "INV-2025-001", customer: "Marcus Rivera", workspace: "PC-01",      duration: "2h 15m", amount: 67.50,  status: "paid",    date: "Jan 22", method: "Cash"  },
  { id: 2, invoiceNo: "INV-2025-002", customer: "Leah Tan",      workspace: "Seat-02",    duration: "3h",     amount: 45.00,  status: "paid",    date: "Jan 22", method: "GCash" },
  { id: 3, invoiceNo: "INV-2025-003", customer: "Sofia Reyes",   workspace: "Meeting-01", duration: "1h",     amount: 300.00, status: "pending", date: "Jan 22", method: "—"    },
  { id: 4, invoiceNo: "INV-2025-004", customer: "Ben Torres",    workspace: "PC-03",      duration: "4h",     amount: 120.00, status: "paid",    date: "Jan 21", method: "Card"  },
  { id: 5, invoiceNo: "INV-2025-005", customer: "Carlo Mendoza", workspace: "Room-B",     duration: "2h",     amount: 300.00, status: "paid",    date: "Jan 21", method: "GCash" },
  { id: 6, invoiceNo: "INV-2025-006", customer: "Dana Cruz",     workspace: "Seat-01",    duration: "1h 30m", amount: 22.50,  status: "overdue", date: "Jan 20", method: "—"    },
];

export const mockRevenueWeekly = [
  { d: "Mon", v: 2400, sessions: 18 },
  { d: "Tue", v: 1800, sessions: 14 },
  { d: "Wed", v: 3200, sessions: 24 },
  { d: "Thu", v: 2900, sessions: 21 },
  { d: "Fri", v: 4100, sessions: 31 },
  { d: "Sat", v: 5200, sessions: 38 },
  { d: "Sun", v: 3800, sessions: 28 },
];

export const mockRevenueMonthly = [
  { d: "Jul", v: 42000 },
  { d: "Aug", v: 51000 },
  { d: "Sep", v: 48000 },
  { d: "Oct", v: 62000 },
  { d: "Nov", v: 58000 },
  { d: "Dec", v: 71000 },
  { d: "Jan", v: 38000 },
];

export const mockPeakHours = [
  { h: "8A",  v: 20 }, { h: "9A",  v: 45 }, { h: "10A", v: 72 },
  { h: "11A", v: 85 }, { h: "12P", v: 60 }, { h: "1P",  v: 55 },
  { h: "2P",  v: 78 }, { h: "3P",  v: 88 }, { h: "4P",  v: 92 },
  { h: "5P",  v: 80 }, { h: "6P",  v: 95 }, { h: "7P",  v: 90 },
  { h: "8P",  v: 75 }, { h: "9P",  v: 50 }, { h: "10P", v: 30 },
];

export const mockSpaceUsage = [
  { name: "PCs",     value: 6, color: "#3b82f6" },
  { name: "Seats",   value: 3, color: "#8b5cf6" },
  { name: "Tables",  value: 2, color: "#06b6d4" },
  { name: "Rooms",   value: 2, color: "#10b981" },
  { name: "Meeting", value: 2, color: "#f59e0b" },
];

export const mockStaff = [
  { id: 1, name: "Adrian Santos", email: "admin@workspacehub.com", role: "owner",   status: "active",   lastLogin: "Jan 22, 2025" },
  { id: 2, name: "Jenny Cruz",    email: "jenny@workspacehub.com", role: "cashier", status: "active",   lastLogin: "Jan 22, 2025" },
  { id: 3, name: "Ricky Lim",     email: "ricky@workspacehub.com", role: "cashier", status: "inactive", lastLogin: "Jan 15, 2025" },
];

export const mockAddons = [
  { id: 1, name: "Snacks Combo",   price: 45, category: "food"      },
  { id: 2, name: "Drinks Package", price: 60, category: "beverage"  },
  { id: 3, name: "Coffee Bundle",  price: 35, category: "beverage"  },
  { id: 4, name: "Printing 10pg",  price: 20, category: "service"   },
  { id: 5, name: "Headset Rental", price: 25, category: "equipment" },
];

export const mockSettings = {
  company: {
    name:     "WorkspaceHub CDO",
    address:  "Divisoria, Cagayan de Oro City",
    phone:    "0917-000-0000",
    email:    "info@workspacehub.com",
    website:  "workspacehub.ph",
    currency: "PHP",
    timezone: "Asia/Manila",
  },
  rates: {
    pc:           30,
    seat:         15,
    shared_table: 20,
    private_room: 150,
    meeting_room: 250,
  },
};
