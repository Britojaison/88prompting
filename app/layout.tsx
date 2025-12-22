import type { Metadata } from "next";
import "./globals.css";

/**
 * Root metadata for the app
 * Shows up in browser tab, previews, etc.
 */
export const metadata: Metadata = {
  title: "Prompt Enhancer",
  description: "Enhance and refine AI prompts with precision and style",
};

/**
 * RootLayout
 * This wraps EVERY page in the app
 * Think of it as the skeleton of the UI
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* 
          App Background Wrapper
          Keeps consistent spacing and theme
        */}
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  );
}
