import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My 3-Month Career Roadmap | Jan-Mar 2026",
  description: "A premium animated roadmap tracking my journey from learning to building to winning. 90 LeetCode problems, 6 freelancing projects, 6 hackathons, and 3 certifications.",
  keywords: ["roadmap", "career", "developer", "hackathons", "leetcode", "aws", "freelancing"],
  authors: [{ name: "Anish John" }],
  openGraph: {
    title: "My 3-Month Career Roadmap",
    description: "From Learning → Building → Winning",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
