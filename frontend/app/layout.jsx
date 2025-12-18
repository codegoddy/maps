import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  title: "Road Incident",
  description: "Comprehensive road management platform for monitoring, maintenance, and safety",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
