import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bahar Fitness & Nutrition Agent",
  description: "Bahar's responsive fitness, nutrition, meal-planning and daily tracking system.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
