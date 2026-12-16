
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

type ReportLine = {
  id?: string;
  currentModel?: { name?: string };
  recommended?: { name?: string };
  currentCost?: number;
  optimizedCost?: number;
};

type PublicReport = {
  currentMonthly?: number;
  optimizedMonthly?: number;
  monthlySavings?: number;
  annualSavings?: number;
  lines?: ReportLine[];
};

type StoredReport = {
  public_report: PublicReport;
  created_at: string;
};

export default async function SharedReport({ params }: Props) {
  const { id } = await params;

  const valid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id
    );

  let payload: StoredReport | null = null;
  let message = "This report could not be found.";

  if (
    valid &&
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    try {
      const { createClient } = await import("@supabase/supabase-js");

      const db = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      const { data, error } = await db
        .from("reports")
        .select("public_report, created_at")
        .eq("id", id)
        .single();

      if (error || !data) {
        message = "This report could not be found.";
      } else {
        payload = data as unknown as StoredReport;
      }
    } catch {
      message = "Report storage is temporarily unavailable.";
    }
  } else if (valid) {
    message =
      "Report sharing is not configured. Add the Supabase server environment variables and run supabase/schema.sql.";
  }

  const report = payload?.public_report;

  return (
    <main className="shell">
      <div className="panel">
        <span className="tag">SHARED REPORT</span>
        <h1>TokenWise report</h1>

        {report ? (
          <>
            <p className="muted">
              Saved{" "}
              {new Date(payload!.created_at).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "UTC",
              })}{" "}
              (UTC)
            </p>

            <div className="grid2">
              <div>
                <div className="muted">Current monthly spend</div>
                <div className="stat">
                  {Number(report.currentMonthly ?? 0).toLocaleString(
                    "en-US",
                    { style: "currency", currency: "USD" }
                  )}
                </div>
              </div>

              <div>
                <div className="muted">Optimized monthly spend</div>
                <div className="stat">
                  {Number(report.optimizedMonthly ?? 0).toLocaleString(
                    "en-US",
                    { style: "currency", currency: "USD" }
                  )}
                </div>
              </div>

              <div>
                <div className="muted">Potential monthly savings</div>
                <div className="stat">
                  {Number(report.monthlySavings ?? 0).toLocaleString(
                    "en-US",
                    { style: "currency", currency: "USD" }
                  )}
                </div>
              </div>

              <div>
                <div className="muted">Potential annual savings</div>
                <div className="stat">
                  {Number(report.annualSavings ?? 0).toLocaleString(
                    "en-US",
                    { style: "currency", currency: "USD" }
                  )}
                </div>
              </div>
            </div>

            <h2>Workload recommendations</h2>

            <div style={{ overflowX: "auto" }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Current model</th>
                    <th>Recommended model</th>
                    <th>Current cost</th>
                    <th>Optimized cost</th>
                  </tr>
                </thead>

                <tbody>
                  {(Array.isArray(report.lines) ? report.lines : []).map(
                    (line, index) => (
                      <tr key={line.id ?? index}>
                        <td>{line.currentModel?.name ?? "—"}</td>
                        <td>{line.recommended?.name ?? "—"}</td>
                        <td>
                          ${Number(line.currentCost ?? 0).toFixed(2)}
                        </td>
                        <td>
                          ${Number(line.optimizedCost ?? 0).toFixed(2)}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>

            <p className="muted">
              Estimates only. Verify provider prices and evaluate model
              quality before changing production workloads.
            </p>
          </>
        ) : (
          <p className="muted">{message}</p>
        )}

        <Link href="/">← Create a new estimate</Link>
      </div>
    </main>
  );
}
