import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Starter/Leaver Automation Command Center</h1>
      <ul>
        <li>
          <Link href="/actions">Open Recommended Actions</Link>
        </li>
        <li>
          <Link href="/clients/c-abc">Open ABC Ltd client detail</Link>
        </li>
      </ul>
    </main>
  );
}
