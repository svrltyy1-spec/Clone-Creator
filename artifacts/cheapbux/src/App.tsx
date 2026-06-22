import { useState } from "react";

const ROBUX_RATE = 10;
const QUICK_AMOUNTS = [1, 5, 10, 25, 50, 100];

function RobuxCoin2D({ size = 52 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer ring shadow */}
      <circle cx="26" cy="28" r="23" fill="#b8860b" />
      {/* Main coin body */}
      <circle cx="26" cy="26" r="23" fill="url(#coinGrad)" />
      {/* Inner ring */}
      <circle cx="26" cy="26" r="19" fill="none" stroke="#f0c020" strokeWidth="1.5" strokeDasharray="3 2" />
      {/* Shine highlight top-left */}
      <ellipse cx="19" cy="18" rx="5" ry="3" fill="white" opacity="0.35" transform="rotate(-30 19 18)" />
      {/* R$ text */}
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="#7a4f00"
        fontFamily="Nunito, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="-0.5"
      >R$</text>
      <defs>
        <radialGradient id="coinGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="45%" stopColor="#f9c906" />
          <stop offset="100%" stopColor="#d4a000" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function DotBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        backgroundImage: "radial-gradient(circle, #6dd8e8 1.2px, transparent 1.2px)",
        backgroundSize: "28px 28px",
        backgroundColor: "#b8f0f8",
      }}
    />
  );
}

export default function App() {
  const [ttdValue, setTtdValue] = useState<string>("");

  const numericValue = parseFloat(ttdValue) || 0;
  const robuxAmount = Math.floor(numericValue * ROBUX_RATE);

  const handleQuickAmount = (amount: number) => setTtdValue(amount.toString());
  const handleClear = () => setTtdValue("");

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d*$/.test(val)) setTtdValue(val);
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <DotBackground />

      {/* Decorative shapes */}
      <div style={{ position: "fixed", top: "12%", right: "8%", width: 32, height: 32, borderRadius: "50%", background: "#00dff0", border: "2.5px solid #111", zIndex: 1 }} />
      <div style={{ position: "fixed", bottom: "12%", right: "6%", width: 52, height: 52, borderRadius: "50%", background: "#f9c906", border: "3px solid #111", zIndex: 1 }} />
      <div style={{ position: "fixed", bottom: "22%", left: "5%", width: 44, height: 44, borderRadius: "12px", background: "white", border: "3px solid #111", zIndex: 1 }} />
      <div style={{ position: "fixed", top: "28%", left: "3%", width: 28, height: 28, borderRadius: "8px", background: "white", border: "3px solid #111", zIndex: 1, opacity: 0.7 }} />

      {/* Page content */}
      <div style={{
        position: "relative", zIndex: 2,
        display: "flex", flexDirection: "column",
        alignItems: "center", minHeight: "100vh",
        padding: "32px 16px",
      }}>
        {/* Logo */}
        <div style={{ width: "100%", maxWidth: 620, marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/rs-badge-3d.png" alt="R$" style={{ width: 48, height: 48, objectFit: "contain", filter: "drop-shadow(2px 3px 4px rgba(0,0,0,0.25))" }} />
            <span style={{ fontFamily: "Pacifico, cursive", fontSize: 28, color: "#111", letterSpacing: 1 }}>
              CheapBux
            </span>
          </div>
        </div>

        {/* Tagline */}
        <div style={{
          marginBottom: 28, fontSize: 17, fontWeight: 700, color: "#1a5f6a",
          display: "flex", alignItems: "center", gap: 6,
          flexWrap: "wrap", justifyContent: "center", textAlign: "center",
          fontFamily: "Pacifico, cursive", letterSpacing: 0.3,
        }}>
          Turn your{" "}
          <span style={{ background: "#f9c906", border: "2px solid #111", borderRadius: 6, padding: "2px 10px", fontFamily: "Pacifico, cursive", fontSize: 14 }}>TTD</span>
          {" "}into{" "}
          <span style={{ background: "#00dff0", border: "2px solid #111", borderRadius: 6, padding: "2px 10px", fontFamily: "Pacifico, cursive", fontSize: 14, color: "#0a3d44" }}>ROBUX</span>
          {" "}the cartoon way.
        </div>

        {/* Main Card */}
        <div style={{
          background: "white",
          border: "3.5px solid #111",
          borderRadius: 24,
          padding: "32px 32px 24px",
          width: "100%", maxWidth: 620,
          boxShadow: "6px 6px 0px #111",
          position: "relative",
        }}>
          {/* Robot */}
          <div style={{ position: "absolute", top: -64, right: 20 }}>
            <img src="/robot-3d.png" alt="Robot" style={{ width: 120, height: 120, objectFit: "contain", filter: "drop-shadow(3px 6px 8px rgba(0,0,0,0.3))" }} />
          </div>

          {/* You have (TTD) */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontFamily: "Pacifico, cursive", fontSize: 14, color: "#444", display: "block", marginBottom: 8 }}>
              You have (TTD)
            </label>
            <div style={{
              display: "flex", alignItems: "center",
              border: "3px solid #111", borderRadius: 14,
              background: "#e8fafd", padding: "0 16px", height: 64,
            }}>
              <span style={{ fontWeight: 900, fontSize: 26, color: "#555", marginRight: 12, lineHeight: 1 }}>$</span>
              <input
                type="text"
                inputMode="decimal"
                value={ttdValue}
                onChange={handleInput}
                placeholder="0"
                style={{
                  flex: 1, background: "transparent", border: "none", outline: "none",
                  fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 28,
                  color: ttdValue ? "#111" : "#bbb", width: "100%", textAlign: "center",
                }}
              />
            </div>
          </div>

          {/* Quick amounts */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
            {QUICK_AMOUNTS.map((amt) => (
              <button
                key={amt}
                onClick={() => handleQuickAmount(amt)}
                style={{
                  border: "2.5px solid #111", borderRadius: 999,
                  background: numericValue === amt ? "#f9c906" : "white",
                  fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 14,
                  padding: "6px 16px", cursor: "pointer",
                  boxShadow: numericValue === amt ? "2px 2px 0 #111" : "none",
                  transition: "all 0.1s",
                }}
              >
                ${amt}
              </button>
            ))}
          </div>

          {/* Down arrow */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{
              width: 50, height: 50, borderRadius: "50%",
              background: "#f9c906", border: "3px solid #111",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "3px 3px 0 #111",
            }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 4v14M4 11l7 7 7-7" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* You get */}
          <div style={{
            background: "linear-gradient(135deg, #00dff0 0%, #00c8d7 100%)",
            border: "3px solid #111", borderRadius: 16,
            padding: "20px 24px", position: "relative",
            overflow: "hidden", marginBottom: 20,
          }}>
            {/* Watermark */}
            <div style={{ position: "absolute", right: -10, top: "50%", transform: "translateY(-50%)", opacity: 0.15, pointerEvents: "none" }}>
              <img src="/rs-watermark-3d.png" alt="" style={{ width: 120, height: 120, objectFit: "contain" }} />
            </div>

            <div style={{ fontFamily: "Pacifico, cursive", fontSize: 13, color: "#004a52", marginBottom: 10 }}>
              You get
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <RobuxCoin2D size={54} />
              <span style={{ fontFamily: "Pacifico, cursive", fontSize: 44, color: "#111", lineHeight: 1 }}>
                {robuxAmount.toLocaleString()}
              </span>
              <span style={{ fontFamily: "Pacifico, cursive", fontSize: 18, color: "#004a52", alignSelf: "flex-end", paddingBottom: 6 }}>R$</span>
            </div>
            <div style={{ fontFamily: "Pacifico, cursive", fontSize: 12, color: "#004a52" }}>
              Sweet! That's {robuxAmount.toLocaleString()} Robux for ${numericValue % 1 === 0 ? numericValue.toFixed(0) : numericValue.toFixed(2)} TTD.
            </div>
          </div>

          {/* Clear */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={handleClear}
              style={{
                border: "2.5px solid #111", borderRadius: 10,
                background: "white", fontFamily: "Pacifico, cursive",
                fontSize: 13, letterSpacing: 1,
                padding: "8px 20px", cursor: "pointer",
                boxShadow: "2px 2px 0 #111", transition: "all 0.1s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#f9c906"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "white"; }}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
