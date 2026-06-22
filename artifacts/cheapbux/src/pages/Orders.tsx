import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";

interface Order {
  id: number;
  robloxUsername: string;
  ttdAmount: number;
  robuxAmount: number;
  status: string;
  createdAt: string;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, React.CSSProperties> = {
    pending:  { background: "#fff3cd", border: "2px solid #111", color: "#856404" },
    approved: { background: "#d4edda", border: "2px solid #111", color: "#155724" },
    rejected: { background: "#f8d7da", border: "2px solid #111", color: "#721c24" },
  };
  const icons: Record<string, string> = { pending: "⏳", approved: "✅", rejected: "❌" };
  return (
    <span style={{ ...styles[status] ?? styles.pending, borderRadius: 8, padding: "3px 10px", fontWeight: 800, fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4 }}>
      {icons[status] ?? "?"} {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function Orders() {
  const { isAuthenticated, login, user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return; }
    fetch("/api/orders", { credentials: "include" })
      .then(r => r.json())
      .then((data: Order[]) => { setOrders(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [isAuthenticated]);

  return (
    <div style={{ minHeight: "100vh", background: "#fffbe8" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "radial-gradient(circle, #e8d800 1.2px, transparent 1.2px)", backgroundSize: "28px 28px", backgroundColor: "#fffbe8" }} />
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", padding: "28px 16px" }}>
        {/* Header */}
        <div style={{ width: "100%", maxWidth: 640, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <Link href="/">
            <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <img src="/cheapbux-logo-2d.png" alt="CheapBux" style={{ width: 40, height: 40 }} />
              <span style={{ fontWeight: 900, fontSize: 24, letterSpacing: 2 }}>CHEAPBUX</span>
            </div>
          </Link>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {user?.isAdmin && <Link href="/admin"><button style={navBtn}>Admin ⚙️</button></Link>}
            <Link href="/"><button style={navBtn}>← Converter</button></Link>
          </div>
        </div>

        <div style={{ width: "100%", maxWidth: 640 }}>
          <h1 style={{ fontWeight: 900, fontSize: 26, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            📋 My Orders
          </h1>

          {!isAuthenticated ? (
            <div style={card}>
              <p style={{ fontWeight: 700, marginBottom: 16 }}>You need to be logged in to view orders.</p>
              <button onClick={login} style={yellowBtn}>🔑 Log in</button>
            </div>
          ) : loading ? (
            <div style={{ ...card, textAlign: "center", fontWeight: 700 }}>Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div style={{ ...card, textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🛒</div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>No orders yet!</div>
              <Link href="/"><button style={yellowBtn}>Place an Order</button></Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {orders.slice().reverse().map(order => (
                <div key={order.id} style={{ ...card, display: "flex", flexDirection: "column", gap: 8, position: "relative" }}>
                  {order.status === "approved" && (
                    <div style={{ position: "absolute", top: 16, right: 16, fontSize: 28 }}>✅</div>
                  )}
                  {order.status === "rejected" && (
                    <div style={{ position: "absolute", top: 16, right: 16, fontSize: 28 }}>❌</div>
                  )}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 900, fontSize: 18 }}>Order #{order.id}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#888" }}>Roblox Username</div>
                      <div style={{ fontWeight: 800, fontSize: 15 }}>@{order.robloxUsername}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#888" }}>Amount Paid</div>
                      <div style={{ fontWeight: 800, fontSize: 15 }}>${order.ttdAmount} TTD</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#888" }}>Robux</div>
                      <div style={{ fontWeight: 800, fontSize: 15 }}>{order.robuxAmount.toLocaleString()} R$</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#999" }}>
                    Placed {new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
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

const card: React.CSSProperties = { background: "white", border: "3px solid #111", borderRadius: 16, padding: "20px 24px", boxShadow: "4px 4px 0 #111" };
const yellowBtn: React.CSSProperties = { background: "#f9c906", border: "2.5px solid #111", borderRadius: 10, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 14, padding: "8px 20px", cursor: "pointer", boxShadow: "2px 2px 0 #111" };
const navBtn: React.CSSProperties = { background: "white", border: "2.5px solid #111", borderRadius: 8, fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "6px 14px", cursor: "pointer", boxShadow: "2px 2px 0 #111" };
