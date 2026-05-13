import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html><body><div className="min-h-screen grid grid-cols-1 md:grid-cols-[220px_1fr]">
      <aside className="border-r border-slate-800 p-4 space-y-2">
        <h1 className="font-bold text-xl">Flora Career Ops</h1>
        <nav className="flex flex-col gap-2 text-slate-300">
          <Link href="/">Dashboard</Link><Link href="/inbox">Job Inbox</Link><Link href="/pipeline">Pipeline</Link>
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div></body></html>
  );
}
