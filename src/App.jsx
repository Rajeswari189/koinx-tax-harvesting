import { useState } from "react";

export default function App() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          position: "relative",
        }}
      >
        <h1>Tax Optimisation</h1>

        <span
          onClick={() => setShowInfo(!showInfo)}
          style={{
            color: "#60a5fa",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          How it Works?
        </span>

        {showInfo && (
          <div
            style={{
              position: "absolute",
              top: "50px",
              left: "220px",
              background: "white",
              color: "black",
              width: "420px",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <ul>
              <li>See your capital gains in the left card</li>
              <li>Select assets to reduce tax liability</li>
              <li>Updated gains appear in the right card</li>
            </ul>
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h2>Pre Harvesting</h2>
          <p>Profits: $4,049.48</p>
          <p>Losses: $32,127.03</p>
          <p>Net Capital Gains: -$28,077.55</p>
        </div>

        <div
          style={{
            flex: 1,
            background:
              "linear-gradient(135deg,#38bdf8,#2563eb)",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h2>After Harvesting</h2>
          <p>Profits: $4,049.48</p>
          <p>Losses: $32,127.03</p>
          <p>Net Capital Gains: -$28,077.55</p>
        </div>
      </div>
      <div
  style={{
    marginTop: "30px",
    background: "#1e293b",
    borderRadius: "12px",
    padding: "20px",
  }}
>
  <h2>Holdings</h2>

  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      color: "white",
    }}
  >
    <thead>
      <tr>
        <th style={{ padding: "12px", textAlign: "left" }}>
          Asset
        </th>

        <th style={{ padding: "12px" }}>
          Holdings
        </th>

        <th style={{ padding: "12px" }}>
          Current Price
        </th>

        <th style={{ padding: "12px" }}>
          Short-Term
        </th>

        <th style={{ padding: "12px" }}>
          Long-Term
        </th>

        <th style={{ padding: "12px" }}>
          Amount To Sell
        </th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td style={{ padding: "12px" }}>
          Bitcoin (BTC)
        </td>

        <td style={{ textAlign: "center" }}>
          1.5 BTC
        </td>

        <td style={{ textAlign: "center" }}>
          $104,250
        </td>

        <td
          style={{
            textAlign: "center",
            color: "#22c55e",
          }}
        >
          $13.24M
        </td>

        <td style={{ textAlign: "center" }}>
          $0
        </td>

        <td style={{ textAlign: "center" }}>
          <input type="checkbox" />
        </td>
      </tr>

      <tr>
        <td style={{ padding: "12px" }}>
          Ethereum (ETH)
        </td>

        <td style={{ textAlign: "center" }}>
          20 ETH
        </td>

        <td style={{ textAlign: "center" }}>
          $2,531
        </td>

        <td
          style={{
            textAlign: "center",
            color: "#ef4444",
          }}
        >
          -$16.76M
        </td>

        <td style={{ textAlign: "center" }}>
          $0
        </td>

        <td style={{ textAlign: "center" }}>
          <input type="checkbox" />
        </td>
      </tr>

      <tr>
        <td style={{ padding: "12px" }}>
          BNB
        </td>

        <td style={{ textAlign: "center" }}>
          70 BNB
        </td>

        <td style={{ textAlign: "center" }}>
          $665
        </td>

        <td
          style={{
            textAlign: "center",
            color: "#ef4444",
          }}
        >
          -$303K
        </td>

        <td style={{ textAlign: "center" }}>
          $0
        </td>

        <td style={{ textAlign: "center" }}>
          <input type="checkbox" />
        </td>
      </tr>
    </tbody>
  </table>
</div>
    </div>
  );
}