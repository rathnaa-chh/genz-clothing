import { useState } from "react";
import { Search, Eye, X, Package, MapPin, CreditCard } from "lucide-react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

/**
 * Cambodian address format used throughout:
 * {houseNo} Street {streetNo}, Sangkat {sangkat}, Khan {khan}, {city}
 * e.g. "100E0 Street 118, Sangkat Phsar Thmey I, Khan Daun Penh, PHNOM PENH"
 */
interface Address {
  houseNo: string;
  street: string;
  sangkat: string;   // sub-district
  khan: string;      // district
  city: string;
}

interface Order {
  id: string;
  customer: string;
  email: string;
  phone: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: "Delivered" | "Processing" | "Shipped" | "Pending" | "Cancelled";
  address: Address;
  payment: string;
}

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

/** Renders a Cambodian address as a single formatted string */
function formatAddress(a: Address): string {
  return `${a.houseNo} Street ${a.street}, Sangkat ${a.sangkat}, Khan ${a.khan}, ${a.city}`;
}

/** Returns the badge color for a given order status */
const statusColors: Record<string, string> = {
  Delivered: "#10b981",
  Processing: "#3b82f6",
  Shipped: "#f59e0b",
  Pending: "#64748b",
  Cancelled: "#ef4444",
};

const statusList = ["All", "Delivered", "Processing", "Shipped", "Pending", "Cancelled"];

// ─────────────────────────────────────────────
// Mock data — replace with real API calls
// All addresses follow Cambodian format
// ─────────────────────────────────────────────

const orders: Order[] = [
  {
    id: "#ORD-7821",
    customer: "Alicia Chen",
    email: "alicia.chen@email.com",
    phone: "+855 12 345 678",
    date: "Jun 12, 2026",
    items: [{ name: "Black Tee", qty: 10, price: 39.99 }],
    total: 399.90,
    status: "Delivered",
    address: { houseNo: "100E0", street: "118", sangkat: "Phsar Thmey I", khan: "Daun Penh", city: "PHNOM PENH" },
    payment: "Visa •••• 4242",
  },
  {
    id: "#ORD-7820",
    customer: "Marcus Reid",
    email: "marcus.reid@email.com",
    phone: "+855 17 234 567",
    date: "Jun 12, 2026",
    items: [
      { name: "Chopped Hoodie", qty: 1, price: 25.99 },
      { name: "White Basic Tee", qty: 2, price: 12.99 },
    ],
    total: 51.97,
    status: "Processing",
    address: { houseNo: "23B", street: "271", sangkat: "Tuol Svay Prey I", khan: "Chamkarmon", city: "PHNOM PENH" },
    payment: "Mastercard •••• 8821",
  },
  {
    id: "#ORD-7819",
    customer: "Sofia Patel",
    email: "sofia.patel@email.com",
    phone: "+855 89 456 789",
    date: "Jun 11, 2026",
    items: [{ name: "White Basic Tee", qty: 17, price: 12.99 }],
    total: 220.83,
    status: "Shipped",
    address: { houseNo: "45A", street: "199", sangkat: "Tuol Tumpung II", khan: "Chamkarmon", city: "PHNOM PENH" },
    payment: "PayPal",
  },
  {
    id: "#ORD-7818",
    customer: "James Ortega",
    email: "james.ortega@email.com",
    phone: "+855 11 567 890",
    date: "Jun 11, 2026",
    items: [{ name: "Black Tee", qty: 25, price: 39.99 }],
    total: 999.75,
    status: "Delivered",
    address: { houseNo: "78", street: "63", sangkat: "Boeung Keng Kang I", khan: "Chamkarmon", city: "PHNOM PENH" },
    payment: "Visa •••• 1337",
  },
  {
    id: "#ORD-7817",
    customer: "Yuki Nakamura",
    email: "yuki.nakamura@email.com",
    phone: "+855 96 678 901",
    date: "Jun 10, 2026",
    items: [
      { name: "High-Waisted Mom Jeans", qty: 7, price: 42.99},
      { name: "Classic Blue Jeans", qty: 13, price: 37.99 },
    ],
    total: 827.86,
    status: "Pending",
    address: { houseNo: "12C", street: "310", sangkat: "Boeung Kak II", khan: "Toul Kork", city: "PHNOM PENH" },
    payment: "Apple Pay",
  },
  {
    id: "#ORD-7816",
    customer: "Elena Kovacs",
    email: "elena.kovacs@email.com",
    phone: "+855 15 789 012",
    date: "Jun 10, 2026",
    items: [{ name: "Zip-Up Hoodie", qty: 13, price: 27.99 }],
    total: 363.87,
    status: "Cancelled",
    address: { houseNo: "55", street: "432", sangkat: "Phnom Penh Thmei", khan: "Sen Sok", city: "PHNOM PENH" },
    payment: "Visa •••• 9981",
  },
  {
    id: "#ORD-7815",
    customer: "David Okafor",
    email: "david.okafor@email.com",
    phone: "+855 78 890 123",
    date: "Jun 9, 2026",
    items: [{ name: "Denim Jacket", qty: 3, price: 49.99 }],
    total: 149.97,
    status: "Delivered",
    address: { houseNo: "9D", street: "508", sangkat: "Phsar Depou I", khan: "Toul Kork", city: "PHNOM PENH" },
    payment: "Mastercard •••• 5566",
  },
  {
    id: "#ORD-7814",
    customer: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+855 98 901 234",
    date: "Jun 9, 2026",
    items: [{ name: "Fleece Lined Hoodie", qty: 11, price: 32.99 }],
    total: 362.89,
    status: "Shipped",
    address: { houseNo: "30", street: "169", sangkat: "Veal Vong", khan: "7 Makara", city: "PHNOM PENH" },
    payment: "PayPal",
  },
];

// ─────────────────────────────────────────────
// Main Orders Page
// ─────────────────────────────────────────────

export function Orders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // The order whose detail modal is open (null = closed)
  const [detail, setDetail] = useState<Order | null>(null);

  // Filter by order ID/customer name and by status
  const filtered = orders
    .filter((o) =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase())
    )
    .filter((o) => statusFilter === "All" || o.status === statusFilter);

  return (
    <div className="flex flex-col gap-6 p-6 pt-24">  

      {/* Page header */}
      <div>
        <h1 style={{ color: "var(--foreground)", marginBottom: 4 }}>Orders</h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: 13 }}>{orders.length} total orders</p>
      </div>

      {/* Search + status filter bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="flex items-center gap-2 rounded-lg px-3 py-2"
          style={{ background: "var(--card)", border: "1px solid var(--border)", flex: "1 1 200px", minWidth: 0 }}
        >
          <Search size={14} style={{ color: "var(--muted-foreground)", flexShrink: 0 }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or customer…"
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: "var(--foreground)", minWidth: 0 }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {statusList.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className="rounded-lg px-3 py-2 cursor-pointer transition-colors"
              style={{
                fontSize: 12,
                fontWeight: 500,
                border: "1px solid var(--border)",
                background: statusFilter === s ? "var(--primary)" : "var(--card)",
                color: statusFilter === s ? "#fff" : "var(--muted-foreground)",
                outline: "none",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Orders table */}
      <div className="rounded-lg overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Order ID", "Customer", "Date", "Items", "Total", "Address", "Status", ""].map((h, i) => (
                  <th
                    key={i}
                    className="text-left px-5 py-3"
                    style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr
                  key={o.id}
                  style={{ borderBottom: "1px solid var(--border)" }}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--primary)", fontWeight: 500 }}>{o.id}</td>

                  <td className="px-5 py-3">
                    <p style={{ fontSize: 13, color: "var(--foreground)", fontWeight: 500 }}>{o.customer}</p>
                    <p style={{ fontSize: 11, color: "var(--muted-foreground)" }}>{o.email}</p>
                  </td>

                  <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--muted-foreground)", whiteSpace: "nowrap" }}>{o.date}</td>

                  <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                    {o.items.length} item{o.items.length !== 1 ? "s" : ""}
                  </td>

                  <td className="px-5 py-3" style={{ fontSize: 13, color: "var(--foreground)", fontWeight: 500 }}>
                    ${o.total.toFixed(2)}
                  </td>

                  {/* Abbreviated address — full address shown in detail modal */}
                  <td className="px-5 py-3" style={{ maxWidth: 200 }}>
                    <p style={{ fontSize: 12, color: "var(--muted-foreground)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {o.address.houseNo} St. {o.address.street}, {o.address.sangkat}
                    </p>
                    <p style={{ fontSize: 11, color: "var(--muted-foreground)", opacity: 0.6 }}>{o.address.khan}, {o.address.city}</p>
                  </td>

                  <td className="px-5 py-3">
                    <span
                      className="rounded-full px-2.5 py-0.5"
                      style={{
                        fontSize: 11,
                        fontWeight: 500,
                        background: (statusColors[o.status] || "#64748b") + "20",
                        color: statusColors[o.status] || "#64748b",
                      }}
                    >
                      {o.status}
                    </span>
                  </td>

                  <td className="px-5 py-3">
                    <button
                      onClick={() => setDetail(o)}
                      className="p-1.5 rounded cursor-pointer transition-colors hover:bg-white/10"
                      style={{ color: "var(--muted-foreground)", border: "none", background: "transparent" }}
                      title="View order details"
                    >
                      <Eye size={14} />
                    </button>
                  </td>
                </tr>
              ))}

              {/* Empty state */}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center" style={{ color: "var(--muted-foreground)", fontSize: 13 }}>
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Order detail modal ──────────────────────────── */}
      {detail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)" }}
        >
          <div
            className="w-full max-w-lg rounded-xl flex flex-col overflow-hidden"
            style={{ background: "var(--card)", border: "1px solid var(--border)", maxHeight: "90vh" }}
          >
            {/* Modal header */}
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: "1px solid var(--border)", flexShrink: 0 }}
            >
              <div>
                <h3 style={{ color: "var(--foreground)", margin: 0 }}>{detail.id}</h3>
                <p style={{ color: "var(--muted-foreground)", fontSize: 12, marginTop: 2 }}>{detail.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-2.5 py-0.5"
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    background: (statusColors[detail.status] || "#64748b") + "20",
                    color: statusColors[detail.status] || "#64748b",
                  }}
                >
                  {detail.status}
                </span>
                <button
                  onClick={() => setDetail(null)}
                  style={{ color: "var(--muted-foreground)", border: "none", background: "transparent", cursor: "pointer" }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable modal body */}
            <div className="px-6 py-5 flex flex-col gap-5 overflow-y-auto" style={{ scrollbarWidth: "none" }}>

              {/* Customer info */}
              <div>
                <p style={{ fontSize: 11, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>
                  Customer
                </p>
                <p style={{ fontSize: 14, color: "var(--foreground)", fontWeight: 500 }}>{detail.customer}</p>
                <p style={{ fontSize: 12, color: "var(--muted-foreground)" }}>{detail.email}</p>
                <p style={{ fontSize: 12, color: "var(--muted-foreground)" }}>{detail.phone}</p>
              </div>

              {/* Line items */}
              <div>
                <p style={{ fontSize: 11, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>
                  Items
                </p>
                <div className="flex flex-col gap-2">
                  {detail.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg px-4 py-3"
                      style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
                    >
                      <div className="flex items-center gap-3">
                        <span style={{ color: "var(--muted-foreground)" }}><Package size={14} /></span>
                        <span style={{ fontSize: 13, color: "var(--foreground)" }}>{item.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>×{item.qty}</span>
                        <span style={{ fontSize: 13, color: "var(--foreground)", fontWeight: 500 }}>
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-3">
                  <span style={{ fontSize: 15, fontWeight: 600, color: "var(--foreground)" }}>
                    Total: ${detail.total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Shipping address (Cambodian format) + Payment */}
              <div className="grid grid-cols-1 gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>

                {/* Shipping address block */}
                <div
                  className="rounded-lg p-4 flex flex-col gap-2"
                  style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-center gap-2" style={{ color: "var(--muted-foreground)" }}>
                    <MapPin size={13} />
                    <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em" }}>Shipping Address</span>
                  </div>
                  {/* Each address component on its own line for readability */}
                  <div style={{ fontSize: 12, color: "var(--foreground)", lineHeight: 1.8 }}>
                    {/* House number + street */}
                    <p>{detail.address.houseNo} Street {detail.address.street}</p>
                    {/* Sangkat (sub-district) */}
                    <p>Sangkat {detail.address.sangkat}</p>
                    {/* Khan (district) */}
                    <p>Khan {detail.address.khan}</p>
                    {/* City */}
                    <p style={{ fontWeight: 500, letterSpacing: "0.02em" }}>{detail.address.city}</p>
                  </div>
                  {/* Full formatted address in a copyable chip */}
                  <p
                    className="rounded px-2 py-1"
                    style={{ fontSize: 10, color: "var(--muted-foreground)", background: "var(--muted)", lineHeight: 1.5, wordBreak: "break-all" }}
                  >
                    {formatAddress(detail.address)}
                  </p>
                </div>

                {/* Payment method block */}
                <div
                  className="rounded-lg p-4 flex flex-col gap-2"
                  style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-center gap-2" style={{ color: "var(--muted-foreground)" }}>
                    <CreditCard size={13} />
                    <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em" }}>Payment</span>
                  </div>
                  <p style={{ fontSize: 12, color: "var(--foreground)" }}>{detail.payment}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
