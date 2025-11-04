import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Her Foundation - Admin Dashboard",
  description: "Admin dashboard for managing doctors, patients, and healthcare services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ fontFamily: 'var(--font-geist-sans)' }}>
        {children}
      </body>
    </html>
  );
}
