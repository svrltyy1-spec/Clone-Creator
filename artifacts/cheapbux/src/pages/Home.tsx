import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";

const ROBUX_RATE = 10;

function RobuxCoin({ size = 52 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <circle cx="26" cy="28" r="23" fill="#b8860b" />
      <circle cx="26" cy="26" r="23" fill="url(#cg)" />
      <circle cx="26" cy="26" r="19" fill="none" stroke="#f0c020" strokeWidth="1.5" strokeDasharray="3 2" />
      <ellipse cx="19" cy="18" rx="5" ry="3" fill="white" opacity="0.35" transform="rotate(-30 19 18)" />
      <text x="50%" y="53%" dominantBaseline="middle" textAnchor="middle" fill="#7a4f00" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="17">R$</text>
      <defs>
        <radialGradient id="cg" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="45%" stopColor="#f9c906" />
          <stop offset="100%" stopColor="#d4a000" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export default function Home() {
  const { user, isAuthenticated, login } = useAuth();
  const [ttdAmount, setTtdAmount] = useState(10);
  const [robloxUsername, setRobloxUsername] = useState("");
  const [ordering, setOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState("");

  const robuxAmount = ttdAmount * ROBUX_RATE;

  const handleOrder = async () => {
    if (!isAuthenticated) {
      login();
      return;
    }
    if (!robloxUsername.trim()) {
      setOrderError("Please enter your Roblox username.");
      return;
    }
    setOrdering(true);
    setOrderError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ robloxUsername: robloxUsername.trim(), ttdAmount, robuxAmount }),
      });
      if (!res.ok) throw new Error("Failed to place order");
      setOrderSuccess(true);
    } catch {
      setOrderError("Failed to place order. Please try again.");
    } finally {
      setOrdering(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fffbe8", position: "relative", overflowX: "hidden" }}>
      {/* Dot background */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "radial-gradient(circle, #e8d800 1.2px, transparent 1.2px)", backgroundSize: "28px 28px", backgroundColor: "#fffbe8" }} />

      {/* Decorative circles */}
      <div style={{ position: "fixed", top: "10%", right: "6%", width: 40, height: 40, borderRadius: "50%", background: "#f9c906", border: "3px solid #111", zIndex: 1 }} />
      <div style={{ position: "fixed", bottom: "14%", right: "5%", width: 28, height: 28, borderRadius: "50%", background: "#111", zIndex: 1 }} />
      <div style={{ position: "fixed", bottom: "20%", left: "4%", width: 44, height: 44, borderRadius: "12px", background: "white", border: "3px solid #111", zIndex: 1 }} />
      <div style={{ position: "fixed", top: "30%", left: "3%", width: 24, height: 24, borderRadius: "6px", background: "#f9c906", border: "2.5px solid #111", zIndex: 1 }} />

      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", minHeight: "100vh", padding: "28px 16px" }}>
        {/* Header */}
        <div style={{ width: "100%", maxWidth: 620, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src="/cheapbux-logo-2d.png" alt="CheapBux" style={{ width: 48, height: 48, objectFit: "contain" }} />
            <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, fontSize: 30, color: "#111", letterSpacing: 2 }}>CHEAPBUX</span>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {isAuthenticated ? (
              <>
                <Link href="/orders">
                  <button style={navBtnStyle}>My Orders</button>
                </Link>
                {user?.isAdmin && (
                  <Link href="/admin">
                    <button style={{ ...navBtnStyle, background: "#111", color: "#f9c906" }}>Admin</button>
                  </Link>
                )}
                <span style={{ fontWeight: 700, fontSize: 13, color: "#555" }}>@{user?.username}</span>
              </>
            ) : (
              <button onClick={login} style={yellowBtnStyle}>Log in</button>
            )}
          </div>
        </div>

        {/* Tagline */}
        <div style={{ marginBottom: 24, fontSize: 17, fontWeight: 700, color: "#333", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "center", textAlign: "center" }}>
          Turn your{" "}
          <span style={{ background: "#f9c906", border: "2.5px solid #111", borderRadius: 6, padding: "2px 10px", fontWeight: 900, fontSize: 15 }}>TTD</span>
          {" "}into{" "}
          <span style={{ background: "#111", border: "2.5px solid #111", borderRadius: 6, padding: "2px 10px", fontWeight: 900, fontSize: 15, color: "#f9c906" }}>ROBUX</span>
          {" "}the cartoon way.
        </div>

        {/* Main Card */}
        <div style={{ background: "white", border: "3.5px solid #111", borderRadius: 24, padding: "32px 32px 28px", width: "100%", maxWidth: 620, boxShadow: "6px 6px 0px #111", position: "relative" }}>
          {/* Avatar */}
          <div style={{ position: "absolute", top: -72, right: 16 }}>
            <img src="/roblox-avatar-2d.png" alt="Avatar" style={{ width: 110, height: 110, objectFit: "contain", filter: "drop-shadow(3px 5px 0 rgba(0,0,0,0.2))" }} />
          </div>

          {/* Amount slider */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "center" }}>
              <label style={{ fontWeight: 800, fontSize: 15 }}>You pay (TTD)</label>
              <span style={{ fontWeight: 900, fontSize: 22, background: "#f9c906", border: "2.5px solid #111", borderRadius: 8, padding: "2px 14px" }}>${ttdAmount}</span>
            </div>
            <input type="range" min={1} max={100} value={ttdAmount} onChange={e => setTtdAmount(Number(e.target.value))} style={{ width: "100%" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, color: "#888", marginTop: 4 }}>
              <span>$1</span><span>$100</span>
            </div>
          </div>

          {/* Quick amounts */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
            {[1, 5, 10, 25, 50, 100].map((amt) => (
              <button key={amt} onClick={() => setTtdAmount(amt)} style={{ border: "2.5px solid #111", borderRadius: 999, background: ttdAmount === amt ? "#f9c906" : "white", fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 14, padding: "5px 14px", cursor: "pointer", boxShadow: ttdAmount === amt ? "2px 2px 0 #111" : "none" }}>
                ${amt}
              </button>
            ))}
          </div>

          {/* Arrow */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#f9c906", border: "3px solid #111", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 3px 0 #111" }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 4v14M4 11l7 7 7-7" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>

          {/* You get panel */}
          <div style={{ background: "#f9c906", border: "3px solid #111", borderRadius: 16, padding: "20px 24px", marginBottom: 20, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", opacity: 0.1 }}>
              <svg width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" stroke="#111" strokeWidth="5" fill="none" /><text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#111" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="32">R$</text></svg>
            </div>
            <div style={{ fontWeight: 800, fontSize: 13, color: "#555", marginBottom: 8 }}>You get</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <RobuxCoin size={50} />
              <span style={{ fontWeight: 900, fontSize: 44, color: "#111", lineHeight: 1 }}>{robuxAmount.toLocaleString()}</span>
              <span style={{ fontWeight: 800, fontSize: 18, color: "#333", alignSelf: "flex-end", paddingBottom: 6 }}>R$</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#555" }}>
              Sweet! That's {robuxAmount.toLocaleString()} Robux for ${ttdAmount} TTD.
            </div>
          </div>

          {/* Roblox username input */}
          {isAuthenticated && !orderSuccess && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontWeight: 800, fontSize: 14, display: "block", marginBottom: 6 }}>Your Roblox Username</label>
              <input
                type="text"
                placeholder="e.g. CoolPlayer123"
                value={robloxUsername}
                onChange={e => setRobloxUsername(e.target.value)}
                style={{ width: "100%", border: "2.5px solid #111", borderRadius: 10, padding: "10px 14px", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 15, outline: "none", background: "#fffbe8" }}
              />
            </div>
          )}

          {orderError && (
            <div style={{ background: "#ffe0e0", border: "2px solid #cc0000", borderRadius: 8, padding: "8px 14px", marginBottom: 12, fontWeight: 700, fontSize: 13, color: "#cc0000" }}>
              {orderError}
            </div>
          )}

          {orderSuccess ? (
            <div style={{ background: "#e8ffe8", border: "2.5px solid #111", borderRadius: 12, padding: "14px 20px", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>✅</div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>Order placed! We'll process it soon.</div>
              <Link href="/orders"><button style={{ ...yellowBtnStyle, marginTop: 12 }}>View My Orders</button></Link>
            </div>
          ) : (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button onClick={() => { setTtdAmount(10); setRobloxUsername(""); setOrderSuccess(false); setOrderError(""); }} style={clearBtnStyle}>CLEAR</button>
              <button onClick={handleOrder} disabled={ordering} style={{ ...yellowBtnStyle, fontSize: 16, padding: "10px 28px", opacity: ordering ? 0.7 : 1 }}>
                {ordering ? "Placing..." : isAuthenticated ? "🛒 Order Now" : "🔑 Login to Order"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const yellowBtnStyle: React.CSSProperties = {
  background: "#f9c906",
  border: "2.5px solid #111",
  borderRadius: 10,
  fontFamily: "Nunito, sans-serif",
  fontWeight: 800,
  fontSize: 14,
  padding: "8px 20px",
  cursor: "pointer",
  boxShadow: "2px 2px 0 #111",
};

const navBtnStyle: React.CSSProperties = {
  background: "white",
  border: "2.5px solid #111",
  borderRadius: 8,
  fontFamily: "Nunito, sans-serif",
  fontWeight: 800,
  fontSize: 13,
  padding: "6px 14px",
  cursor: "pointer",
  boxShadow: "2px 2px 0 #111",
};

const clearBtnStyle: React.CSSProperties = {
  background: "white",
  border: "2.5px solid #111",
  borderRadius: 10,
  fontFamily: "Nunito, sans-serif",
  fontWeight: 800,
  fontSize: 13,
  letterSpacing: 1,
  padding: "8px 18px",
  cursor: "pointer",
  boxShadow: "2px 2px 0 #111",
};
