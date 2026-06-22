import { useState } from "react";

const ROBUX_RATE = 80; // Robux per TTD

const QUICK_AMOUNTS = [1, 5, 10, 25, 50, 100];

function RsBadge({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="8" fill="#f9c906" />
      <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#111" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="16">R$</text>
    </svg>
  );
}

function RobuxCoin({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="22" r="22" fill="#f9c906" />
      <circle cx="22" cy="22" r="18" fill="#e0b400" />
      <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#111" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="14">R$</text>
    </svg>
  );
}

function Robot() {
  return (
    <svg width="90" height="110" viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* antenna */}
      <rect x="41" y="0" width="8" height="14" rx="4" fill="#00c8d7" stroke="#111" strokeWidth="2.5" />
      <circle cx="45" cy="4" r="5" fill="#f9c906" stroke="#111" strokeWidth="2.5" />
      {/* head */}
      <rect x="14" y="12" width="62" height="48" rx="12" fill="#00c8d7" stroke="#111" strokeWidth="3" />
      {/* visor strip */}
      <rect x="20" y="22" width="50" height="20" rx="6" fill="#111" />
      {/* eyes */}
      <circle cx="33" cy="32" r="6" fill="#f9c906" />
      <circle cx="57" cy="32" r="6" fill="#f9c906" />
      <circle cx="33" cy="32" r="3" fill="#111" />
      <circle cx="57" cy="32" r="3" fill="#111" />
      {/* mouth */}
      <rect x="30" y="48" width="30" height="6" rx="3" fill="#111" />
      <rect x="33" y="48" width="5" height="6" rx="0" fill="#00c8d7" />
      <rect x="42" y="48" width="5" height="6" rx="0" fill="#00c8d7" />
      <rect x="51" y="48" width="5" height="6" rx="0" fill="#00c8d7" />
      {/* body */}
      <rect x="20" y="58" width="50" height="36" rx="10" fill="#00a8b5" stroke="#111" strokeWidth="3" />
      {/* chest detail */}
      <rect x="30" y="66" width="30" height="14" rx="5" fill="#00c8d7" stroke="#111" strokeWidth="2" />
      <circle cx="35" cy="73" r="3" fill="#f9c906" />
      <circle cx="45" cy="73" r="3" fill="#f9c906" />
      <circle cx="55" cy="73" r="3" fill="#f9c906" />
      {/* arms */}
      <rect x="4" y="60" width="16" height="28" rx="8" fill="#00c8d7" stroke="#111" strokeWidth="2.5" />
      <rect x="70" y="60" width="16" height="28" rx="8" fill="#00c8d7" stroke="#111" strokeWidth="2.5" />
      {/* feet */}
      <rect x="22" y="90" width="18" height="14" rx="6" fill="#00a8b5" stroke="#111" strokeWidth="2.5" />
      <rect x="50" y="90" width="18" height="14" rx="6" fill="#00a8b5" stroke="#111" strokeWidth="2.5" />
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
        backgroundImage: "radial-gradient(circle, #a8e6ec 1.2px, transparent 1.2px)",
        backgroundSize: "28px 28px",
        backgroundColor: "#d6f5f8",
      }}
    />
  );
}

export default function App() {
  const [ttdValue, setTtdValue] = useState<string>("");

  const numericValue = parseFloat(ttdValue) || 0;
  const robuxAmount = Math.floor(numericValue * ROBUX_RATE);

  const handleQuickAmount = (amount: number) => {
    setTtdValue(amount.toString());
  };

  const handleClear = () => {
    setTtdValue("");
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d*$/.test(val)) {
      setTtdValue(val);
    }
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <DotBackground />

      {/* Decorative shapes */}
      <div style={{
        position: "fixed", top: "12%", right: "8%",
        width: 32, height: 32, borderRadius: "50%",
        background: "#00c8d7", zIndex: 1,
      }} />
      <div style={{
        position: "fixed", bottom: "12%", right: "6%",
        width: 52, height: 52, borderRadius: "50%",
        background: "#f9c906", border: "3px solid #111", zIndex: 1,
      }} />
      <div style={{
        position: "fixed", bottom: "22%", left: "5%",
        width: 44, height: 44, borderRadius: "12px",
        background: "white", border: "3px solid #111", zIndex: 1,
      }} />
      <div style={{
        position: "fixed", top: "28%", left: "3%",
        width: 28, height: 28, borderRadius: "8px",
        background: "white", border: "3px solid #111", zIndex: 1, opacity: 0.7,
      }} />

      {/* Page content */}
      <div style={{
        position: "relative", zIndex: 2,
        display: "flex", flexDirection: "column",
        alignItems: "center", minHeight: "100vh",
        padding: "32px 16px",
      }}>
        {/* Header / Logo */}
        <div style={{ width: "100%", maxWidth: 620, marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <RsBadge size={44} />
            <span style={{
              fontFamily: "Nunito, sans-serif",
              fontWeight: 900,
              fontSize: 30,
              letterSpacing: 1,
              color: "#111",
            }}>CHEAPBUX</span>
          </div>
        </div>

        {/* Tagline */}
        <div style={{
          marginBottom: 28,
          fontSize: 17,
          fontWeight: 700,
          color: "#333",
          display: "flex",
          alignItems: "center",
          gap: 6,
          flexWrap: "wrap",
          justifyContent: "center",
          textAlign: "center",
        }}>
          Turn your{" "}
          <span style={{
            background: "#f9c906", border: "2px solid #111",
            borderRadius: 6, padding: "2px 8px",
            fontWeight: 900, fontSize: 15,
          }}>TTD</span>
          {" "}into{" "}
          <span style={{
            background: "#00c8d7", border: "2px solid #111",
            borderRadius: 6, padding: "2px 8px",
            fontWeight: 900, fontSize: 15, color: "#111",
          }}>ROBUX</span>
          {" "}the cartoon way.
        </div>

        {/* Main Card */}
        <div style={{
          background: "white",
          border: "3.5px solid #111",
          borderRadius: 24,
          padding: "32px 32px 24px",
          width: "100%",
          maxWidth: 620,
          boxShadow: "6px 6px 0px #111",
          position: "relative",
        }}>
          {/* Robot mascot */}
          <div style={{
            position: "absolute",
            top: -10,
            right: 24,
            transform: "translateY(-50%)",
          }}>
            <Robot />
          </div>

          {/* You have (TTD) */}
          <div style={{ marginBottom: 12 }}>
            <label style={{
              fontWeight: 800, fontSize: 15, color: "#333",
              display: "block", marginBottom: 8,
            }}>
              You have (TTD)
            </label>
            <div style={{
              display: "flex", alignItems: "center",
              border: "3px solid #111", borderRadius: 14,
              background: "#f0fbfc", padding: "0 16px",
              height: 64,
            }}>
              <span style={{
                fontWeight: 900, fontSize: 26, color: "#555",
                marginRight: 12, lineHeight: 1,
              }}>$</span>
              <input
                type="text"
                inputMode="decimal"
                value={ttdValue}
                onChange={handleInput}
                placeholder="0"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontFamily: "Nunito, sans-serif",
                  fontWeight: 800,
                  fontSize: 28,
                  color: ttdValue ? "#111" : "#bbb",
                  width: "100%",
                  textAlign: "center",
                }}
              />
            </div>
          </div>

          {/* Quick amount buttons */}
          <div style={{
            display: "flex", gap: 8, flexWrap: "wrap",
            justifyContent: "center", marginBottom: 24,
          }}>
            {QUICK_AMOUNTS.map((amt) => (
              <button
                key={amt}
                onClick={() => handleQuickAmount(amt)}
                style={{
                  border: "2.5px solid #111",
                  borderRadius: 999,
                  background: numericValue === amt ? "#f9c906" : "white",
                  fontFamily: "Nunito, sans-serif",
                  fontWeight: 800,
                  fontSize: 14,
                  padding: "6px 16px",
                  cursor: "pointer",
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
                <path d="M11 4v14M4 11l7 7 7-7" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* You get (Robux) */}
          <div style={{
            background: "#00c8d7",
            border: "3px solid #111",
            borderRadius: 16,
            padding: "20px 24px",
            position: "relative",
            overflow: "hidden",
            marginBottom: 20,
          }}>
            {/* watermark */}
            <div style={{
              position: "absolute", right: -10, top: "50%",
              transform: "translateY(-50%)",
              opacity: 0.18,
              pointerEvents: "none",
            }}>
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="58" stroke="#006a75" strokeWidth="6"/>
                <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#006a75" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="38">R$</text>
              </svg>
            </div>

            <div style={{ fontWeight: 800, fontSize: 14, color: "#004a52", marginBottom: 10 }}>
              You get
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <RobuxCoin size={48} />
              <span style={{
                fontFamily: "Nunito, sans-serif",
                fontWeight: 900,
                fontSize: 42,
                color: "#111",
                lineHeight: 1,
              }}>
                {robuxAmount.toLocaleString()}
              </span>
              <span style={{
                fontWeight: 800, fontSize: 18, color: "#004a52",
                alignSelf: "flex-end", paddingBottom: 6,
              }}>R$</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#004a52" }}>
              Sweet! That's {robuxAmount.toLocaleString()} Robux for ${numericValue.toFixed(0)} TTD.
            </div>
          </div>

          {/* Clear button */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={handleClear}
              style={{
                border: "2.5px solid #111",
                borderRadius: 10,
                background: "white",
                fontFamily: "Nunito, sans-serif",
                fontWeight: 800,
                fontSize: 13,
                letterSpacing: 1,
                padding: "8px 20px",
                cursor: "pointer",
                boxShadow: "2px 2px 0 #111",
                transition: "all 0.1s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = "#f9c906";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = "white";
              }}
            >
              CLEAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
