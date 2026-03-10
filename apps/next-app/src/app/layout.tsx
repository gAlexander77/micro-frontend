export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <div style={{ padding: "1rem 2rem", backgroundColor: "#eee" }}>
          <a href="/" style={{ color: "#333", textDecoration: "none" }}>
            ← Back to Shell
          </a>
        </div>
        <main style={{ padding: "2rem" }}>{children}</main>
      </body>
    </html>
  );
}
