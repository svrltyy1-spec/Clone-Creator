import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";

interface Order {
  id: number;
  userId: string;
  username: string;
  robloxUsername: string;
  ttdAmount: number;
  robuxAmount: number;
  status: string;
  createdAt: string;
}

export default function Admin() {
  const { isAuthenticated, user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");

  const fetchOrders = useCallback(() => {
    fetch("/api/admin/orders", { credentials: "include" })
      .then(r => r.json())
      .then((data: Order[]) => { setOrders(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (isAuthenticated && user?.isAdmin) fetchOrders();
    else setLoading(false);
  }, [isAuthenticated, user, fetchOrders]);

  const handleAction = async (id: number, action: "approve" | "reject") => {
    await fetch(`/api/admin/orders/${id}/${action}`, { method: "PUT", credentials: "include" });
    fetchOrders();
  };

  const filtered = orders.filter(o => filter === "all" || o.status === filter);
  const pendingCount = orders.filter(o => o.status === "pending").length;

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div style={{ minHeight: "100vh", background: "#fffbe8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ background: "white", border: "3px solid #111", borderRadius: 16, padding: "40px", boxShadow: "4px 4px 0 #111", textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔒</div>
          <div style={{ fontWeight: 900, fontSize: 20, marginBottom: 16 }}>Admin Access Only</div>
          <Link href="/"><button style={yellowBtn}>← Go Home</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#fffbe8" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "radial-gradient(circle, #e8d800 1.2px, transparent 1.2px)", backgroundSize: "28px 28px", backgroundColor: "#fffbe8" }} />
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", padding: "28px 16px" }}>
        {/* Header */}
        <div style={{ width: "100%", maxWidth: 720, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <Link href="/">
            <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <img src="/cheapbux-logo-2d.png" alt="CheapBux" style={{ width: 40, height: 40 }} />
              <span style={{ fontWeight: 900, fontSize: 24, letterSpacing: 2 }}>CHEAPBUX</span>
            </div>
          </Link>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: 13, color: "#555" }}>@{user.username}</span>
            <Link href="/"><button style={navBtn}>← Back</button></Link>
          </div>
        </div>

        <div style={{ width: "100%", maxWidth: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
            <h1 style={{ fontWeight: 900, fontSize: 26 }}>⚙️ Admin Panel</h1>
            {pendingCount > 0 && (
              <span style={{ background: "#f9c906", border: "2.5px solid #111", borderRadius: 999, padding: "2px 12px", fontWeight: 900, fontSize: 13 }}>
                {pendingCount} pending
              </span>
            )}
          </div>
          <p style={{ fontWeight: 700, color: "#666", marginBottom: 24, fontSize: 14 }}>Approve or reject Robux orders below.</p>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {(["pending", "all", "approved", "rejected"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ border: "2.5px solid #111", borderRadius: 999, background: filter === f ? "#111" : "white", color: filter === f ? "#f9c906" : "#111", fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "5px 16px", cursor: "pointer", boxShadow: filter === f ? "2px 2px 0 #555" : "none" }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ ...card, textAlign: "center", fontWeight: 700 }}>Loading orders...</div>
          ) : filtered.length === 0 ? (
            <div style={{ ...card, textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
              <div style={{ fontWeight: 700 }}>No {filter === "all" ? "" : filter} orders.</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.slice().reverse().map(order => (
                <div key={order.id} style={{ ...card }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 900, fontSize: 16 }}>Order #{order.id}</span>
                        <StatusChip status={order.status} />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
                        <Info label="Replit User" value={`@${order.username}`} />
                        <Info label="Roblox User" value={`@${order.robloxUsername}`} />
                        <Info label="TTD Paid" value={`$${order.ttdAmount}`} />
                        <Info label="Robux" value={`${order.robuxAmount.toLocaleString()} R$`} />
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#999", marginTop: 8 }}>
                        {new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                    {order.status === "pending" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <button onClick={() => handleAction(order.id, "approve")} style={{ background: "#d4edda", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "8px 16px", cursor: "pointer", boxShadow: "2px 2px 0 #111" }}>
                          ✅ Approve
                        </button>
                        <button onClick={() => handleAction(order.id, "reject")} style={{ background: "#f8d7da", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "8px 16px", cursor: "pointer", boxShadow: "2px 2px 0 #111" }}>
                          ❌ Reject
                        </button>
                      </div>
                    )}
                    {order.status === "approved" && <div style={{ fontSize: 36 }}>✅</div>}
                    {order.status === "rejected" && <div style={{ fontSize: 36 }}>❌</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: 14 }}>{value}</div>
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const map: Record<string, { bg: string; color: string; icon: string }> = {
    pending:  { bg: "#fff3cd", color: "#856404", icon: "⏳" },
    approved: { bg: "#d4edda", color: "#155724", icon: "✅" },
    rejected: { bg: "#f8d7da", color: "#721c24", icon: "❌" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span style={{ background: s.bg, border: "2px solid #111", color: s.color, borderRadius: 8, padding: "2px 8px", fontWeight: 800, fontSize: 12 }}>
      {s.icon} {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

const card: React.CSSProperties = { background: "white", border: "3px solid #111", borderRadius: 16, padding: "20px 24px", boxShadow: "4px 4px 0 #111" };
const yellowBtn: React.CSSProperties = { background: "#f9c906", border: "2.5px solid #111", borderRadius: 10, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 14, padding: "8px 20px", cursor: "pointer", boxShadow: "2px 2px 0 #111" };
const navBtn: React.CSSProperties = { background: "white", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "6px 14px", cursor: "pointer", boxShadow: "2px 2px 0 #111" };
