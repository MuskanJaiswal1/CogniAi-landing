import "./globals.css";
import Navbar from "@/components/Navbar"

export const metadata = {
  title: "CogniAI",
  description: "AI Powered Data Analytics Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-black via-zinc-900 to-black text-white min-h-screen relative overflow-x-hidden">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
