export const APP_NAME = "Micro Frontend PoC";

export const APPS = [
  { name: "Shell (Home)", path: "/", framework: "Next.js" },
  { name: "Next.js App", path: "/nextapp", framework: "Next.js" },
  { name: "React App", path: "/reactapp", framework: "React + Vite" },
  { name: "Svelte App", path: "/svelteapp", framework: "SvelteKit" },
  { name: "Vue App", path: "/vueapp", framework: "Vue + Vite" },
  { name: "Angular App", path: "/angularapp", framework: "Angular" },
] as const;

export type AppInfo = (typeof APPS)[number];

export const COLORS: Record<string, string> = {
  "Next.js": "#0070f3",
  "React + Vite": "#61dafb",
  SvelteKit: "#ff3e00",
  "Vue + Vite": "#42b883",
  Angular: "#dd0031",
};
