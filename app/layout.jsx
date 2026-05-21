import "./globals.css";

export const metadata = {
  title: "Obsidia — Premium Workspace Objects",
  description:
    "Curated workspace objects for agencies, freelancers, and businesses who refuse to compromise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}