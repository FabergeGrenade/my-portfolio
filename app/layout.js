import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Portfolio",
  description: "Portfolio website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gray-100 p-4 border-b">
          <div className="max-w-4xl mx-auto flex gap-6">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About Me</Link>
            <Link href="/work" className="hover:underline">My Work</Link>
            <Link href="/ux-strategy" className="hover:underline">UX Strategy</Link>
            <Link href="/articles" className="hover:underline">Articles</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}