
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MODELS,
  PROVIDERS,
} from "@/lib/models";
import type { Workload } from "@/lib/schema";
import { calculateReport } from "@/lib/cost-engine";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const blank = (): Workload => ({
  id: crypto.randomUUID(),
  modelId: "gpt-6.2-sol",
  requests: 40000,
  inputTokens: 1200,
  outputTokens: 300,
  task: "chat",
  quality: "balanced",
  repeatedPrefixPct: 35,
  batchPct: 20,
});

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);

function isWorkloadArray(value: unknown): value is Workload[] {
  if (!Array.isArray(value) || value.length === 0) return false;

  return value.every(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.modelId === "string" &&
      MODELS.some((model) => model.id === item.modelId) &&
      Number.isFinite(item.requests) &&
      Number.isFinite(item.inputTokens) &&
      Number.isFinite(item.outputTokens) &&
      Number.isFinite(item.repeatedPrefixPct) &&
      Number.isFinite(item.batchPct)
  );
}

export default function Home() {
  const [items, setItems] = useState<Workload[]>([blank()]);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const [report, setReport] =
    useState<ReturnType<typeof calculateReport> | null>(null);

  // Load saved workloads once when the page opens.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("tokenwise-workloads");

      if (raw) {
        const saved: unknown = JSON.parse(raw);

        if (isWorkloadArray(saved)) {
          setItems(saved);
        } else {
          localStorage.removeItem("tokenwise-workloads");
        }
      }
    } catch {
      localStorage.removeItem("tokenwise-workloads");
    } finally {
      setHydrated(true);
    }
  }, []);

  // Save only after the initial loading is complete.
  useEffect(() => {
    if (!hydrated) return;

    localStorage.setItem(
      "tokenwise-workloads",
      JSON.stringify(items)
    );
  }, [items, hydrated]);

  // Update a workload field.
  const update = (
    id: string,
    key: keyof Workload,
    value: unknown
  ) => {
    setItems((old) =>
      old.map((w) =>
        w.id === id ? { ...w, [key]: value } : w
      )
    );

    setReport(null);
  };

  // Add a new workload.
  const addLine = () => {
    setItems((old) => [...old, blank()]);
    setReport(null);
    setMessage("");
  };

  // Remove a workload.
  const removeLine = (id: string) => {
    setItems((old) => old.filter((w) => w.id !== id));
    setReport(null);
    setMessage("");
  };

  // Format currency.
  const fmt = (n: number) => money(n);

  // Extract workload details using AI.
  async function extract() {
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "AI intake unavailable"
        );
      }

      if (!isWorkloadArray(result.workloads)) {
        throw new Error(
          "Invalid workload data received. Please use manual entry."
        );
      }

      setItems(result.workloads);
      setReport(null);

      setMessage(
        "Workload extracted successfully. Review all values before calculating."
      );
    } catch (error) {
      setMessage(
        (error instanceof Error
          ? error.message
          : "Something went wrong.") +
          " You can continue using the manual form."
      );
    } finally {
      setBusy(false);
    }
  }

  // Calculate the optimization report.
  function analyze() {
    try {
      const result = calculateReport(items);

      setReport(result);
      setMessage(
        "Estimate generated. Review the pricing and quality assumptions below."
      );
    } catch (error) {
      setReport(null);

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to calculate the report."
      );
    }
  }

 

  return (
    <main className="shell">
      <header className="row" style={{ marginBottom: 36 }}>
        <div>
          <div className="tag">
            METERLINE · FREE LLM COST CHECK
          </div>

          <h1 style={{ fontSize: 38, margin: "14px 0 6px" }}>
            Stop overpaying for AI.
          </h1>

          <p className="muted">
            Find practical ways to lower your LLM API bill
            without guessing about quality.
          </p>
        </div>

        <a className="muted" href="#workload">
          Open calculator ↓
        </a>
      </header>

      <section
        className="grid2"
        style={{ marginBottom: 20 }}
      >
        <div className="panel">
          <div className="muted">A simple promise</div>
          <h2>One clear view of your LLM spend.</h2>

          <p className="muted">
            Compare model tiers, repeated prompt caching,
            batch-eligible traffic and routing assumptions
            in one explainable estimate.
          </p>
        </div>

        <div className="panel">
          <div className="muted">Privacy-first workflow</div>
          <h2>No account required.</h2>

          <p className="muted">
            Your workload stays in this browser until you
            choose to save or share a report. Demo mode
            does not persist data to a backend.
          </p>
        </div>
      </section>

      <section
        id="workload"
        className="panel"
        style={{ marginBottom: 20 }}
      >
        <div className="row">
          <h2>1. Describe your workload</h2>
          <span className="tag">Optional AI intake</span>
        </div>

        <div className="field">
          <label htmlFor="description">
            Describe usage in plain English
          </label>

          <textarea
            id="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="We run a support bot with 40,000 chats per month, about 1,200 input tokens and 300 output tokens per chat."
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <button
            className="btn secondary"
            onClick={extract}
            disabled={busy || !description.trim()}
          >
            {busy ? "Extracting…" : "Extract workload with AI"}
          </button>

          <span className="muted" style={{ fontSize: 12 }}>
            Requires GEMINI_API_KEY on the server.
            Manual mode always works.
          </span>
        </div>
      </section>

      <section
        className="panel"
        style={{ marginBottom: 20 }}
      >
        <div className="row">
          <h2>2. Review workload lines</h2>

          <button
            className="btn secondary"
            onClick={addLine}
          >
            + Add line
          </button>
        </div>

        {items.map((w, i) => (
          <div
            key={w.id}
            style={{
              padding: "18px 0",
              borderTop: "1px solid #293c53",
            }}
          >
            <div className="row">
              <strong>Workload {i + 1}</strong>

              <button
                className="btn secondary"
                onClick={() => removeLine(w.id)}
                disabled={items.length === 1}
              >
                Remove
              </button>
            </div>

            <div
              className="grid2"
              style={{ marginTop: 14 }}
            >
              <div className="field">
                <label>Current model</label>

                <select
                  value={w.modelId}
                  onChange={(e) =>
                    update(w.id, "modelId", e.target.value)
                  }
                >
                  {PROVIDERS.map((provider) => (
                    <optgroup
                      key={provider}
                      label={provider}
                    >
                      {MODELS.filter(
                        (m) => m.provider === provider
                      ).map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Task type</label>

                <select
                  value={w.task}
                  onChange={(e) =>
                    update(w.id, "task", e.target.value)
                  }
                >
                  {[
                    "chat",
                    "classification",
                    "summarisation",
                    "code",
                    "rag",
                    "agentic",
                  ].map((x) => (
                    <option key={x} value={x}>
                      {x}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Requests / month</label>

                <input
                  type="number"
                  min="1"
                  value={w.requests}
                  onChange={(e) =>
                    update(w.id, "requests", +e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Input tokens / request</label>

                <input
                  type="number"
                  min="0"
                  value={w.inputTokens}
                  onChange={(e) =>
                    update(w.id, "inputTokens", +e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Output tokens / request</label>

                <input
                  type="number"
                  min="0"
                  value={w.outputTokens}
                  onChange={(e) =>
                    update(w.id, "outputTokens", +e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Quality requirement</label>

                <select
                  value={w.quality}
                  onChange={(e) =>
                    update(w.id, "quality", e.target.value)
                  }
                >
                  <option value="frontier">
                    Must stay frontier
                  </option>
                  <option value="balanced">
                    Good enough is fine
                  </option>
                  <option value="budget">
                    Cheapest that works
                  </option>
                </select>
              </div>

              <div className="field">
                <label>
                  Repeated input prefix: {w.repeatedPrefixPct}%
                </label>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={w.repeatedPrefixPct}
                  onChange={(e) =>
                    update(
                      w.id,
                      "repeatedPrefixPct",
                      +e.target.value
                    )
                  }
                />
              </div>

              <div className="field">
                <label>
                  Requests that can wait: {w.batchPct}%
                </label>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={w.batchPct}
                  onChange={(e) =>
                    update(w.id, "batchPct", +e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        ))}

        <button
          className="btn"
          onClick={analyze}
          style={{ marginTop: 12 }}
        >
          Calculate my savings →
        </button>

        {message && (
          <p className="muted" role="status">
            {message}
          </p>
        )}
      </section>

      {report && (
        <section className="panel" id="results">
          <div className="tag">YOUR ESTIMATE</div>

          <h2 style={{ fontSize: 30 }}>
            Your optimization report
          </h2>

          <div
            className="grid2"
            style={{ margin: "18px 0" }}
          >
            <div>
              <div className="muted">
                Current monthly spend
              </div>
              <div className="stat">
                {fmt(report.currentMonthly)}
              </div>
            </div>

            <div>
              <div className="muted">
                Optimized monthly spend
              </div>
              <div className="stat">
                {fmt(report.optimizedMonthly)}
              </div>
            </div>

            <div>
              <div className="muted">
                Potential monthly savings
              </div>
              <div
                className="stat"
                style={{ color: "#62e4be" }}
              >
                {fmt(report.monthlySavings)}
              </div>
            </div>

            <div>
              <div className="muted">
                Potential annual savings
              </div>
              <div
                className="stat"
                style={{ color: "#62e4be" }}
              >
                {fmt(report.annualSavings)}
              </div>
            </div>
          </div>

          {report.monthlySavings > 1000 ? (
            <p className="tag">
              Large potential savings: consider a
              Meterline committed-capacity discussion.
            </p>
          ) : report.monthlySavings < 50 ? (
            <p className="muted">
              This setup appears relatively efficient
              or has limited savings. We won&apos;t invent a large opportunity.
            </p>
          ) : null}

          <h3>Optimization levers (estimated USD / month)</h3>

          <div style={{ height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={Object.entries(report.levers).map(
                  ([name, value]) => ({ name, value })
                )}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#304258"
                />
                <XAxis dataKey="name" stroke="#9eafc5" />
                <YAxis stroke="#9eafc5" />
                <Tooltip
                  formatter={(v) => fmt(Number(v))}
                />
                <Bar
                  dataKey="value"
                  fill="#48d6b0"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <h3>Per-line recommendation</h3>

          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Current model</th>
                  <th>Suggested model</th>
                  <th>Current</th>
                  <th>Optimized</th>
                  <th>Why</th>
                </tr>
              </thead>

              <tbody>
                {report.lines.map((line) => (
                  <tr key={line.id}>
                    <td>{line.currentModel.name}</td>
                    <td>{line.recommended.name}</td>
                    <td>{fmt(line.currentCost)}</td>
                    <td>{fmt(line.optimizedCost)}</td>
                    <td>{line.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Top alternatives</h3>

          {report.lines.map((line, i) => (
            <div
              key={line.id}
              style={{ marginBottom: 16 }}
            >
              <strong>Workload {i + 1}</strong>

              <table className="table">
                <tbody>
                  {line.options.map((model) => (
                    <tr key={model.id}>
                      <td>{model.name}</td>
                      <td>{model.tier}</td>
                      <td>
                        ${model.input} input / ${model.output}
                        {" "}output per 1M
                      </td>
                      <td>{model.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          <p className="muted" style={{ fontSize: 12 }}>
            Estimates use USD list prices, simplified
            routing assumptions and published discounts
            where available. Quality is not guaranteed by
            price tier. Run task-specific evaluations before
            changing production traffic. Provider cache,
            batch, region and time-of-day rules may differ.
          </p>

          <button
            className="btn secondary"
            onClick={() => {
              const payload = JSON.stringify(report, null, 2);
              navigator.clipboard
                ?.writeText(payload)
                .then(() => setMessage("Report JSON copied."))
                .catch(() =>
                  setMessage("Could not copy report data.")
                );
            }}
          >
            Copy report data
          </button>
        </section>
      )}

      <footer
        className="muted"
        style={{ padding: "30px 0", fontSize: 12 }}
      >
        TokenWise is an independent demo concept for the
        Meterline assignment. Not affiliated with the
        providers listed. Prices are snapshots and must
        be rechecked before commercial use.okk end
      </footer>
    </main>
  );
}
