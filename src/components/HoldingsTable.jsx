function HoldingsTable({ holdings = [] }) {
  return (
    <div
      style={{
        background: "#1b1f24",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
      }}
    >
      <h2>Holdings</h2>

      <table
        style={{
          width: "100%",
          color: "white",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Asset</th>
            <th>Holding</th>
            <th>Current Price</th>
            <th>STCG</th>
            <th>LTCG</th>
          </tr>
        </thead>

        <tbody>
          {holdings.map((item, index) => (
            <tr key={index}>
              <td>{item.coin}</td>
              <td>{item.totalHolding}</td>
              <td>₹{item.currentPrice}</td>
              <td>₹{item.stcg.gain}</td>
              <td>₹{item.ltcg.gain}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HoldingsTable;