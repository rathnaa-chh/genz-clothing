import { useState } from "react";
import { Search, Shield, User as UserIcon } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Customer" | "Moderator";
  joinDate: string;
  orders: number;
  spent: number;
  status: "Active" | "Suspended";
  avatar: string;
}

const users: User[] = [
  { id: 1, name: "Alicia Chen", email: "alicia.chen@email.com", role: "Customer", joinDate: "Jan 4, 2024", orders: 24, spent: 1842.50, status: "Active", avatar: "AC" },
  { id: 2, name: "Marcus Reid", email: "marcus.reid@email.com", role: "Admin", joinDate: "Mar 12, 2023", orders: 8, spent: 620.00, status: "Active", avatar: "MR" },
  { id: 3, name: "Sofia Patel", email: "sofia.patel@email.com", role: "Customer", joinDate: "Jun 28, 2024", orders: 12, spent: 987.30, status: "Active", avatar: "SP" },
  { id: 4, name: "James Ortega", email: "james.ortega@email.com", role: "Customer", joinDate: "Sep 15, 2023", orders: 31, spent: 3210.75, status: "Active", avatar: "JO" },
  { id: 5, name: "Yuki Nakamura", email: "yuki.nakamura@email.com", role: "Moderator", joinDate: "Feb 2, 2024", orders: 5, spent: 320.00, status: "Active", avatar: "YN" },
  { id: 6, name: "Elena Kovacs", email: "elena.kovacs@email.com", role: "Customer", joinDate: "Apr 19, 2023", orders: 7, spent: 561.20, status: "Suspended", avatar: "EK" },
  { id: 7, name: "David Okafor", email: "david.okafor@email.com", role: "Customer", joinDate: "Nov 30, 2023", orders: 18, spent: 1480.90, status: "Active", avatar: "DO" },
  { id: 8, name: "Priya Sharma", email: "priya.sharma@email.com", role: "Customer", joinDate: "Jul 7, 2024", orders: 3, spent: 115.50, status: "Active", avatar: "PS" },
  { id: 9, name: "Luca Ferraio", email: "luca.ferraio@email.com", role: "Moderator", joinDate: "May 22, 2023", orders: 14, spent: 870.00, status: "Active", avatar: "LF" },
  { id: 10, name: "Mei Wang", email: "mei.wang@email.com", role: "Customer", joinDate: "Aug 14, 2024", orders: 2, spent: 89.99, status: "Active", avatar: "MW" },
  { id: 11, name: "Carlos Vega", email: "carlos.vega@email.com", role: "Customer", joinDate: "Dec 5, 2023", orders: 9, spent: 744.00, status: "Suspended", avatar: "CV" },
  { id: 12, name: "Amara Diallo", email: "amara.diallo@email.com", role: "Customer", joinDate: "Feb 18, 2025", orders: 1, spent: 38.50, status: "Active", avatar: "AD" },
];

const avatarColors = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

const roleConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  Admin: { color: "#8b5cf6", icon: <Shield size={11} /> },
  Moderator: { color: "#f59e0b", icon: <Shield size={11} /> },
  Customer: { color: "#3b82f6", icon: <UserIcon size={11} /> },
};

const roleList = ["All", "Admin", "Moderator", "Customer"];
const statusList = ["All", "Active", "Suspended"];

export function Users() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = users
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
    .filter((u) => roleFilter === "All" || u.role === roleFilter)
    .filter((u) => statusFilter === "All" || u.status === statusFilter);

  return (
    <div className="flex flex-col gap-6 p-6 pt-24">  
      <div>
        <h1 style={{ color: "var(--foreground)", marginBottom: 4 }}>Users</h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: 13 }}>{users.length} registered users</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--card)", border: "1px solid var(--border)", flex: "1 1 200px", minWidth: 0 }}>
          <Search size={14} style={{ color: "var(--muted-foreground)", flexShrink: 0 }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: "var(--foreground)", minWidth: 0 }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {roleList.map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className="rounded-lg px-3 py-2 cursor-pointer"
              style={{ fontSize: 12, fontWeight: 500, border: "1px solid var(--border)", background: roleFilter === r ? "var(--primary)" : "var(--card)", color: roleFilter === r ? "#fff" : "var(--muted-foreground)", outline: "none" }}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {statusList.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className="rounded-lg px-3 py-2 cursor-pointer"
              style={{ fontSize: 12, fontWeight: 500, border: "1px solid var(--border)", background: statusFilter === s ? "var(--accent)" : "var(--card)", color: statusFilter === s ? "#fff" : "var(--muted-foreground)", outline: "none" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["User", "Role", "Joined", "Orders", "Total Spent", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-3" style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => {
                const avatarColor = avatarColors[u.id % avatarColors.length];
                const role = roleConfig[u.role];
                return (
                  <tr key={u.id} style={{ borderBottom: "1px solid var(--border)" }} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex items-center justify-center rounded-full shrink-0"
                          style={{ width: 34, height: 34, background: avatarColor + "25", color: avatarColor, fontSize: 12, fontWeight: 600 }}
                        >
                          {u.avatar}
                        </div>
                        <div>
                          <p style={{ fontSize: 13, color: "var(--foreground)", fontWeight: 500 }}>{u.name}</p>
                          <p style={{ fontSize: 11, color: "var(--muted-foreground)" }}>{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 w-fit" style={{ fontSize: 11, fontWeight: 500, background: role.color + "20", color: role.color }}>
                        {role.icon} {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--muted-foreground)", whiteSpace: "nowrap" }}>{u.joinDate}</td>
                    <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--foreground)" }}>{u.orders}</td>
                    <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--foreground)", fontWeight: 500 }}>${u.spent.toFixed(2)}</td>
                    <td className="px-5 py-3">
                      <span
                        className="rounded-full px-2.5 py-0.5"
                        style={{ fontSize: 11, fontWeight: 500, background: u.status === "Active" ? "#10b98120" : "#ef444420", color: u.status === "Active" ? "#10b981" : "#ef4444" }}
                      >
                        {u.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center" style={{ color: "var(--muted-foreground)", fontSize: 13 }}>No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
