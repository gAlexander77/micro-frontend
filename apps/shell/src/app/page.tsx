import { APPS, COLORS } from "@micro-frontend/shared";

export default function Home() {
  return (
    <div>
      <h1>Shell - Home</h1>
      <p>
        This is the orchestrator shell built with Next.js. Click a card to
        navigate to a micro frontend powered by a different framework.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        {APPS.filter((a) => a.path !== "/").map((app) => (
          <a
            key={app.path}
            href={app.path}
            style={{
              padding: "2rem",
              borderRadius: "8px",
              border: `2px solid ${COLORS[app.framework] || "#666"}`,
              textDecoration: "none",
              color: "#333",
              textAlign: "center",
              transition: "transform 0.15s",
            }}
          >
            <h3 style={{ color: COLORS[app.framework], margin: "0 0 0.5rem" }}>
              {app.name}
            </h3>
            <p style={{ margin: 0, color: "#666" }}>{app.framework}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
