import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";

const ROBUX_RATE = 10;

function RobuxCoin({ size = 44 }: { size?: number }) {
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

function Crystal({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
      <defs>
        <linearGradient id="cA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="50%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <linearGradient id="cB" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="cC" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ddd6fe" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="cD" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" />
          <stop offset="100%" stopColor="#5b21b6" />
        </linearGradient>
      </defs>
      {/* Main crystal body */}
      <polygon points="50,5 80,35 70,110 30,110 20,35" fill="url(#cA)" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Left face */}
      <polygon points="50,5 20,35 30,110" fill="url(#cC)" opacity="0.7" />
      {/* Right face */}
      <polygon points="50,5 80,35 70,110" fill="url(#cB)" opacity="0.85" />
      {/* Top facet */}
      <polygon points="50,5 80,35 50,45 20,35" fill="url(#cD)" opacity="0.9" />
      {/* Inner highlight */}
      <polygon points="50,5 80,35 50,45 20,35" fill="white" opacity="0.15" />
      {/* Shine streak */}
      <line x1="38" y1="18" x2="33" y2="60" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <line x1="44" y1="12" x2="41" y2="38" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      {/* Bottom flat */}
      <rect x="28" y="108" width="44" height="6" rx="3" fill="#4c1d95" opacity="0.5" />
      {/* Sparkles */}
      <circle cx="82" cy="22" r="3" fill="#f9c906" opacity="0.9" />
      <circle cx="17" cy="50" r="2" fill="#f9c906" opacity="0.7" />
      <circle cx="88" cy="55" r="1.5" fill="white" opacity="0.8" />
    </svg>
  );
}

export default function Home() {
  const { user, isAuthenticated, login } = useAuth();
  const [ttdAmount, setTtdAmount] = useState(0);
  const [robloxUsername, setRobloxUsername] = useState("");
  const [ordering, setOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState("");

  const robuxAmount = ttdAmount * ROBUX_RATE;

  const handleOrder = async () => {
    if (!isAuthenticated) { login(); return; }
    if (ttdAmount === 0) { setOrderError("Please select an amount first."); return; }
    if (!robloxUsername.trim()) { setOrderError("Please enter your Roblox username."); return; }
    setOrdering(true);
    setOrderError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ robloxUsername: robloxUsername.trim(), ttdAmount, robuxAmount }),
      });
      if (!res.ok) throw new Error("Failed");
      setOrderSuccess(true);
    } catch {
      setOrderError("Failed to place order. Please try again.");
    } finally {
      setOrdering(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fffbe8", overflowX: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "radial-gradient(circle, #e8d800 1.2px, transparent 1.2px)", backgroundSize: "28px 28px", backgroundColor: "#fffbe8" }} />

      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 12px 32px" }}>

        {/* Header */}
        <div style={{ width: "100%", maxWidth: 560, marginBottom: 20 }}>
          {/* Top row: logo + nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img src="/cheapbux-logo-2d.png" alt="CheapBux" style={{ width: 38, height: 38, objectFit: "contain" }} />
              <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, fontSize: 22, color: "#111", letterSpacing: 1.5 }}>CHEAPBUX</span>
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              <Link href="/admin">
                <button style={{ ...navBtnStyle, background: "#111", color: "#f9c906", fontSize: 12, padding: "5px 10px" }}>⚙️ Admin</button>
              </Link>
              {isAuthenticated ? (
                <>
                  <Link href="/orders">
                    <button style={{ ...navBtnStyle, fontSize: 12, padding: "5px 10px" }}>My Orders</button>
                  </Link>
                  <span style={{ fontWeight: 700, fontSize: 12, color: "#555" }}>@{user?.username}</span>
                </>
              ) : (
                <button onClick={login} style={{ ...yellowBtnStyle, fontSize: 13, padding: "6px 14px" }}>Log in</button>
              )}
            </div>
          </div>
        </div>

        {/* Crystal + Tagline */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, flexWrap: "wrap", justifyContent: "center" }}>
          <Crystal size={72} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#333", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
              Turn your{" "}
              <span style={{ background: "#f9c906", border: "2.5px solid #111", borderRadius: 6, padding: "1px 8px", fontWeight: 900, fontSize: 13 }}>TTD</span>
              {" "}into{" "}
              <span style={{ background: "#111", border: "2.5px solid #111", borderRadius: 6, padding: "1px 8px", fontWeight: 900, fontSize: 13, color: "#f9c906" }}>ROBUX</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#888", marginTop: 4 }}>1 TTD = 10 Robux · Fast &amp; Easy</div>
          </div>
        </div>

        {/* Main Card */}
        <div style={{ background: "white", border: "3px solid #111", borderRadius: 20, padding: "22px 18px 20px", width: "100%", maxWidth: 560, boxShadow: "5px 5px 0px #111" }}>

          {/* Slider */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "center" }}>
              <label style={{ fontWeight: 800, fontSize: 14 }}>You pay (TTD)</label>
              <span style={{ fontWeight: 900, fontSize: 20, background: "#f9c906", border: "2.5px solid #111", borderRadius: 8, padding: "2px 12px" }}>
                {ttdAmount === 0 ? "$0" : `$${ttdAmount}`}
              </span>
            </div>
            <input
              type="range" min={0} max={100} value={ttdAmount}
              onChange={e => setTtdAmount(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#f9c906" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, color: "#aaa", marginTop: 2 }}>
              <span>$0</span><span>$100</span>
            </div>
          </div>

          {/* Quick amounts */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", marginBottom: 18 }}>
            {[5, 10, 25, 50, 75, 100].map(amt => (
              <button key={amt} onClick={() => setTtdAmount(amt)}
                style={{ border: "2.5px solid #111", borderRadius: 999, background: ttdAmount === amt ? "#f9c906" : "white", fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 13, padding: "4px 12px", cursor: "pointer", boxShadow: ttdAmount === amt ? "2px 2px 0 #111" : "none" }}>
                ${amt}
              </button>
            ))}
          </div>

          {/* Arrow */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#f9c906", border: "2.5px solid #111", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "2px 2px 0 #111" }}>
              <svg width="18" height="18" viewBox="0 0 22 22" fill="none"><path d="M11 4v14M4 11l7 7 7-7" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>

          {/* You get */}
          <div style={{ background: "#f9c906", border: "2.5px solid #111", borderRadius: 14, padding: "16px 18px", marginBottom: 16 }}>
            <div style={{ fontWeight: 800, fontSize: 12, color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>You get</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <RobuxCoin size={42} />
              <span style={{ fontWeight: 900, fontSize: 38, color: "#111", lineHeight: 1 }}>{robuxAmount.toLocaleString()}</span>
              <span style={{ fontWeight: 800, fontSize: 16, color: "#333", alignSelf: "flex-end", paddingBottom: 4 }}>R$</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#555" }}>
              {ttdAmount === 0 ? "Move the slider to see how much Robux you'll get!" : `That's ${robuxAmount.toLocaleString()} Robux for $${ttdAmount} TTD.`}
            </div>
          </div>

          {/* Roblox username */}
          {isAuthenticated && !orderSuccess && (
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontWeight: 800, fontSize: 13, display: "block", marginBottom: 5 }}>Your Roblox Username</label>
              <input
                type="text"
                placeholder="e.g. CoolPlayer123"
                value={robloxUsername}
                onChange={e => setRobloxUsername(e.target.value)}
                style={{ width: "100%", boxSizing: "border-box", border: "2.5px solid #111", borderRadius: 10, padding: "9px 12px", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 14, outline: "none", background: "#fffbe8" }}
              />
            </div>
          )}

          {orderError && (
            <div style={{ background: "#ffe0e0", border: "2px solid #cc0000", borderRadius: 8, padding: "7px 12px", marginBottom: 12, fontWeight: 700, fontSize: 12, color: "#cc0000" }}>
              {orderError}
            </div>
          )}

          {orderSuccess ? (
            <div style={{ background: "#e8ffe8", border: "2.5px solid #111", borderRadius: 12, padding: "14px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 26, marginBottom: 4 }}>✅</div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>Order placed! We'll process it soon.</div>
              <Link href="/orders"><button style={{ ...yellowBtnStyle, marginTop: 10 }}>View My Orders</button></Link>
            </div>
          ) : (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <button
                onClick={() => { setTtdAmount(0); setRobloxUsername(""); setOrderSuccess(false); setOrderError(""); }}
                style={clearBtnStyle}
              >
                CLEAR
              </button>
              <button
                onClick={handleOrder}
                disabled={ordering}
                style={{ ...yellowBtnStyle, fontSize: 15, padding: "10px 22px", opacity: ordering ? 0.7 : 1, flex: 1, maxWidth: 220 }}
              >
                {ordering ? "Placing..." : isAuthenticated ? "🛒 Order Now" : "🔑 Login to Order"}
              </button>
            </div>
          )}
        </div>

        {/* Rate badge */}
        <div style={{ marginTop: 16, background: "white", border: "2.5px solid #111", borderRadius: 999, padding: "5px 18px", fontWeight: 800, fontSize: 12, boxShadow: "2px 2px 0 #111", color: "#333" }}>
          💎 1 TTD = 10 Robux · Instant delivery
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
  padding: "8px 18px",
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
  padding: "6px 12px",
  cursor: "pointer",
  boxShadow: "2px 2px 0 #111",
};

const clearBtnStyle: React.CSSProperties = {
  background: "white",
  border: "2.5px solid #111",
  borderRadius: 10,
  fontFamily: "Nunito, sans-serif",
  fontWeight: 800,
  fontSize: 12,
  letterSpacing: 1,
  padding: "8px 14px",
  cursor: "pointer",
  boxShadow: "2px 2px 0 #111",
};
