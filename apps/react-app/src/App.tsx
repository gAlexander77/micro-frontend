function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", margin: 0 }}>
      <div style={{ padding: "1rem 2rem", backgroundColor: "#eee" }}>
        <a href="/" style={{ color: "#333", textDecoration: "none" }}>
          ← Back to Shell
        </a>
      </div>
      <div style={{ textAlign: "center", marginTop: "4rem", padding: "2rem" }}>
        <h1 style={{ color: "#61dafb", fontSize: "3rem" }}>
          Hello from React
        </h1>
        <p>
          This is a React + Vite micro frontend served under{" "}
          <code>/reactapp</code>
        </p>
      </div>
    </div>
  );
}

export default App;
