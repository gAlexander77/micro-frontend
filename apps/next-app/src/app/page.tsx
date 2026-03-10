export default function Page() {
  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h1 style={{ color: "#0070f3", fontSize: "3rem" }}>
        Hello from Next.js
      </h1>
      <p>
        This is a Next.js micro frontend served under <code>/nextapp</code>
      </p>
      <p style={{ color: "#666" }}>
        Using Multi-Zones with <code>basePath</code> and{" "}
        <code>assetPrefix</code>
      </p>
    </div>
  );
}
