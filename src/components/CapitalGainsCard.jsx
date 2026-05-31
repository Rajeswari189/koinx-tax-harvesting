function CapitalGainsCard({
  title,
  gains,
  blue = false,
  savings = 0,
}) {
  const stcgNet =
    gains.stcg.profits - gains.stcg.losses;

  const ltcgNet =
    gains.ltcg.profits - gains.ltcg.losses;

  const realized =
    stcgNet + ltcgNet;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div
      style={{
        flex: 1,
        background: blue
          ? "linear-gradient(135deg,#1d9bf0,#1570ef)"
          : "#1b1f24",
        padding: "25px",
        borderRadius: "16px",
        color: "white",
        minHeight: "320px",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          fontSize: "28px",
        }}
      >
        {title}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          marginBottom: "20px",
          color: "#cbd5e1",
        }}
      >
        <div></div>
        <div style={{ textAlign: "center" }}>
          Short-term
        </div>
        <div style={{ textAlign: "center" }}>
          Long-term
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          marginBottom: "15px",
        }}
      >
        <div>Profits</div>
        <div style={{ textAlign: "center" }}>
          {formatCurrency(gains.stcg.profits)}
        </div>
        <div style={{ textAlign: "center" }}>
          {formatCurrency(gains.ltcg.profits)}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          marginBottom: "15px",
        }}
      >
        <div>Losses</div>
        <div style={{ textAlign: "center" }}>
          {formatCurrency(gains.stcg.losses)}
        </div>
        <div style={{ textAlign: "center" }}>
          {formatCurrency(gains.ltcg.losses)}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          marginBottom: "25px",
        }}
      >
        <div>Net Capital Gains</div>
        <div style={{ textAlign: "center" }}>
          {formatCurrency(stcgNet)}
        </div>
        <div style={{ textAlign: "center" }}>
          {formatCurrency(ltcgNet)}
        </div>
      </div>

      <hr
        style={{
          borderColor: "#374151",
          marginBottom: "20px",
        }}
      />

      <h2>
        {blue
          ? "Effective Capital Gains"
          : "Realised Capital Gains"}
        :
        {" "}
        {formatCurrency(realized)}
      </h2>

      {blue && savings > 0 && (
        <p
          style={{
            marginTop: "15px",
            color: "#dbeafe",
            fontWeight: "bold",
          }}
        >
          Your taxable capital gains are reduced by{" "}
          {formatCurrency(savings)}
        </p>
      )}
    </div>
  );
}

export default CapitalGainsCard;