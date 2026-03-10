import type { Metadata } from "next";
import { APPS, APP_NAME } from "@micro-frontend/shared";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Micro Frontend Proof of Concept with Turborepo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <nav
          style={{
            display: "flex",
            gap: "1rem",
            padding: "1rem 2rem",
            backgroundColor: "#111",
            color: "#fff",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <strong style={{ marginRight: "1rem" }}>{APP_NAME}</strong>
          {APPS.map((app) => (
            <a
              key={app.path}
              href={app.path}
              style={{ color: "#ccc", textDecoration: "none" }}
            >
              {app.name}
            </a>
          ))}
        </nav>
        <main style={{ padding: "2rem" }}>{children}</main>
      </body>
    </html>
  );
}
