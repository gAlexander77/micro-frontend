import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Micro Frontend PoC",
  description: "Micro Frontend Proof of Concept with Turborepo",
};

const NAV_LINKS = JSON.stringify([
  { label: "Shell (Home)", href: "/" },
  { label: "Next.js App", href: "/nextapp" },
  { label: "React App", href: "/reactapp" },
  { label: "Svelte App", href: "/svelteapp" },
  { label: "Vue App", href: "/vueapp" },
  { label: "Angular App", href: "/angularapp" },
]);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <Script
          src="http://localhost:3006/src/nav.ts"
          strategy="beforeInteractive"
        />
        {/* @ts-expect-error -- custom element */}
        <app-nav app-name="Micro Frontend PoC" links={NAV_LINKS} />
        <main style={{ padding: "2rem" }}>{children}</main>
      </body>
    </html>
  );
}
