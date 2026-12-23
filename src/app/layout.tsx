import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/data/store";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: { default: "VocaBoost AI", template: "%s · VocaBoost AI" },
  description: "Learn Less Boring. Remember More. Speak Better. Write Smarter.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#7000ff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
