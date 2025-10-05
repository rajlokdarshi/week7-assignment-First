export function Card({ name, age, place }) {
  return (
    <div
      className="container"
      style={{
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        maxWidth: "400px",
        margin: "auto",
      }}
    >
      <img
        src="https://img.freepik.com/premium-vector/senior-developer-vector-illustration-style_717774-7828.jpg?w=740"
        alt="Senior Developer Illustration"
        style={{
          width: "100%",
          height: "300px",
        }}
      />

      <h3>
        <b>{name}</b>
        <span style={{ marginLeft: "8px" }}>{age}</span>
      </h3>
      <h4>{place}</h4>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "20px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>80K</p>
          <p style={{ fontSize: "14px", color: "gray" }}>Followers</p>
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>803K</p>
          <p style={{ fontSize: "14px", color: "gray" }}>Likes</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>1.4k</p>
          <p style={{ fontSize: "14px", color: "gray" }}>Comments</p>
        </div>
      </div>
    </div>
  );
}
