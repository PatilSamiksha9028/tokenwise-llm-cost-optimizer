
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function SharedReport({ params }: Props) {
  const { id } = await params;

  return (
    <main className="shell">
      <div className="panel">
        <span className="tag">SHARED REPORT</span>

        <h1>TokenWise report</h1>

        <p className="muted">Report ID: {id}</p>

        <p>
          This public report route is reserved for saved reports.
          Configure Supabase and implement a read-only lookup before
          enabling share links in production.
        </p>

        <Link href="/">Create your own estimate →</Link>
      </div>
    </main>
  );
}
