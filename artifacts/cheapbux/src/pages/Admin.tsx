import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";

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

const TOKEN_KEY = "cheapbux_admin_token";

export default function Admin() {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"pending" | "all" | "approved" | "rejected">("pending");

  const adminFetch = useCallback((url: string, options: RequestInit = {}) => {
    return fetch(url, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.headers ?? {}),
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
  }, [token]);

  const fetchOrders = useCallback(() => {
    if (!token) return;
    setLoading(true);
    adminFetch("/api/admin/orders")
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then((data: Order[]) => { setOrders(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, [token, adminFetch]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleLogin = async () => {
    if (!password.trim()) return;
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json() as { token?: string; error?: string };
      if (res.ok && data.token) {
        sessionStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
      } else {
        setLoginError(data.error ?? "Incorrect password");
      }
    } catch {
      setLoginError("Could not reach server. Try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleAction = async (id: number, action: "approve" | "reject") => {
    await adminFetch(`/api/admin/orders/${id}/${action}`, { method: "PUT" });
    fetchOrders();
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setOrders([]);
  };

  const filtered = orders.filter(o => filter === "all" || o.status === filter);
  const pendingCount = orders.filter(o => o.status === "pending").length;

  // ── Password gate ──────────────────────────────────────────────
  if (!token) {
    return (
      <div style={{ minHeight: "100vh", background: "#fffbe8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "fixed", inset: 0, backgroundImage: "radial-gradient(circle, #e8d800 1.2px, transparent 1.2px)", backgroundSize: "28px 28px", backgroundColor: "#fffbe8" }} />
        <div style={{ position: "relative", background: "white", border: "3.5px solid #111", borderRadius: 20, padding: "40px 36px", width: "100%", maxWidth: 400, boxShadow: "6px 6px 0 #111", textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>⚙️</div>
          <h1 style={{ fontWeight: 900, fontSize: 24, marginBottom: 4 }}>Admin Login</h1>
          <p style={{ fontWeight: 600, fontSize: 13, color: "#666", marginBottom: 24 }}>Enter your admin password to continue.</p>

          <input
            type="password"
            placeholder="Admin password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            style={{ width: "100%", border: "2.5px solid #111", borderRadius: 10, padding: "10px 14px", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 15, outline: "none", background: "#fffbe8", marginBottom: 12 }}
          />

          {loginError && (
            <div style={{ background: "#ffe0e0", border: "2px solid #cc0000", borderRadius: 8, padding: "7px 12px", marginBottom: 12, fontWeight: 700, fontSize: 13, color: "#cc0000" }}>
              {loginError}
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loggingIn}
            style={{ width: "100%", background: "#f9c906", border: "2.5px solid #111", borderRadius: 10, fontFamily: "Nunito, sans-serif", fontWeight: 900, fontSize: 16, padding: "11px 0", cursor: loggingIn ? "wait" : "pointer", boxShadow: "3px 3px 0 #111", marginBottom: 16 }}
          >
            {loggingIn ? "Checking..." : "🔓 Unlock Admin"}
          </button>

          <Link href="/"><div style={{ fontWeight: 700, fontSize: 13, color: "#888", cursor: "pointer", textDecoration: "underline" }}>← Back to converter</div></Link>
        </div>
      </div>
    );
  }

  // ── Admin dashboard ────────────────────────────────────────────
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
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/"><button style={navBtn}>← Converter</button></Link>
            <button onClick={handleLogout} style={{ ...navBtn, background: "#f8d7da" }}>🔒 Logout</button>
          </div>
        </div>

        <div style={{ width: "100%", maxWidth: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
            <h1 style={{ fontWeight: 900, fontSize: 26 }}>⚙️ Admin Panel</h1>
            {pendingCount > 0 && (
              <span style={{ background: "#f9c906", border: "2.5px solid #111", borderRadius: 999, padding: "2px 14px", fontWeight: 900, fontSize: 13 }}>
                {pendingCount} pending
              </span>
            )}
          </div>
          <p style={{ fontWeight: 700, color: "#666", marginBottom: 20, fontSize: 14 }}>
            Approve or reject orders below. Approved orders send Robux; rejected orders are declined.
          </p>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {(["pending", "all", "approved", "rejected"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ border: "2.5px solid #111", borderRadius: 999, background: filter === f ? "#111" : "white", color: filter === f ? "#f9c906" : "#111", fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "5px 18px", cursor: "pointer", boxShadow: filter === f ? "2px 2px 0 #555" : "none" }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ ...card, textAlign: "center", fontWeight: 700, padding: 32 }}>Loading orders...</div>
          ) : filtered.length === 0 ? (
            <div style={{ ...card, textAlign: "center", padding: 36 }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🎉</div>
              <div style={{ fontWeight: 700 }}>No {filter === "all" ? "" : filter} orders right now.</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {filtered.slice().reverse().map(order => (
                <div key={order.id} style={{ ...card, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                      <span style={{ fontWeight: 900, fontSize: 16 }}>Order #{order.id}</span>
                      <StatusChip status={order.status} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 8 }}>
                      <InfoCell label="Replit User" value={`@${order.username}`} />
                      <InfoCell label="Roblox User" value={`@${order.robloxUsername}`} />
                      <InfoCell label="TTD Paid" value={`$${order.ttdAmount} TTD`} />
                      <InfoCell label="Robux" value={`${order.robuxAmount.toLocaleString()} R$`} />
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#aaa" }}>
                      {new Date(order.createdAt).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>

                  {order.status === "pending" ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 110 }}>
                      <button
                        onClick={() => handleAction(order.id, "approve")}
                        style={{ background: "#d4edda", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "9px 0", cursor: "pointer", boxShadow: "2px 2px 0 #111", width: "100%" }}
                      >
                        ✅ Approve
                      </button>
                      <button
                        onClick={() => handleAction(order.id, "reject")}
                        style={{ background: "#f8d7da", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "9px 0", cursor: "pointer", boxShadow: "2px 2px 0 #111", width: "100%" }}
                      >
                        ❌ Reject
                      </button>
                    </div>
                  ) : (
                    <div style={{ fontSize: 40, alignSelf: "center" }}>
                      {order.status === "approved" ? "✅" : "❌"}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: 14 }}>{value}</div>
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const styles: Record<string, React.CSSProperties> = {
    pending:  { background: "#fff3cd", color: "#856404" },
    approved: { background: "#d4edda", color: "#155724" },
    rejected: { background: "#f8d7da", color: "#721c24" },
  };
  const icons: Record<string, string> = { pending: "⏳", approved: "✅", rejected: "❌" };
  return (
    <span style={{ ...(styles[status] ?? styles.pending), border: "2px solid #111", borderRadius: 8, padding: "2px 9px", fontWeight: 800, fontSize: 12 }}>
      {icons[status] ?? "?"} {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

const card: React.CSSProperties = { background: "white", border: "3px solid #111", borderRadius: 16, padding: "20px 24px", boxShadow: "4px 4px 0 #111" };
const navBtn: React.CSSProperties = { background: "white", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "6px 14px", cursor: "pointer", boxShadow: "2px 2px 0 #111" };
