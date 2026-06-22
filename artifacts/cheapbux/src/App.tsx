import { useState } from "react";

const ROBUX_RATE = 10; // 1 TTD = 10 Robux

const QUICK_AMOUNTS = [1, 5, 10, 25, 50, 100];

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
            <img
              src="/rs-badge-3d.png"
              alt="R$ Logo"
              style={{ width: 48, height: 48, objectFit: "contain", filter: "drop-shadow(2px 3px 4px rgba(0,0,0,0.25))" }}
            />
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
            top: -64,
            right: 20,
          }}>
            <img
              src="/robot-3d.png"
              alt="Robot mascot"
              style={{
                width: 120,
                height: 120,
                objectFit: "contain",
                filter: "drop-shadow(3px 6px 8px rgba(0,0,0,0.3))",
              }}
            />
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
            {/* 3D watermark coin */}
            <div style={{
              position: "absolute", right: -10, top: "50%",
              transform: "translateY(-50%)",
              opacity: 0.22,
              pointerEvents: "none",
            }}>
              <img
                src="/rs-watermark-3d.png"
                alt=""
                style={{ width: 120, height: 120, objectFit: "contain" }}
              />
            </div>

            <div style={{ fontWeight: 800, fontSize: 14, color: "#004a52", marginBottom: 10 }}>
              You get
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <img
                src="/robux-coin-3d.png"
                alt="Robux coin"
                style={{
                  width: 54, height: 54, objectFit: "contain",
                  filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.25))",
                }}
              />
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
              Sweet! That's {robuxAmount.toLocaleString()} Robux for ${numericValue % 1 === 0 ? numericValue.toFixed(0) : numericValue.toFixed(2)} TTD.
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
