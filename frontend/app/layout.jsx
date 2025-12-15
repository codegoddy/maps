import "./globals.css";

export const metadata = {
  title: "Road Incident",
  description: "Comprehensive road management platform for monitoring, maintenance, and safety",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
