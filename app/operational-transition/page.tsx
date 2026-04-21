import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";

const transitionPhases = [
  {
    phase: "Phase 1 - Discovery and Baseline",
    window: "Days 1-3",
    actions: [
      "Confirm scope, schedule, access constraints, and compliance requirements.",
      "Capture current-state standards, issue history, and open risk items.",
      "Map critical areas where service interruption is unacceptable.",
    ],
  },
  {
    phase: "Phase 2 - Transition Plan Lock",
    window: "Days 4-6",
    actions: [
      "Publish execution plan with shift schedules, task ownership, and escalation paths.",
      "Define measurable acceptance criteria for each service area.",
      "Approve communication cadence and reporting format with site leadership.",
    ],
  },
  {
    phase: "Phase 3 - Controlled Go-Live",
    window: "Days 7-10",
    actions: [
      "Deploy trained team by shift with on-site supervision coverage.",
      "Run parallel quality checks against baseline and acceptance criteria.",
      "Resolve variances within the same operating cycle.",
    ],
  },
  {
    phase: "Phase 4 - Stabilization and Audit",
    window: "Days 11-30",
    actions: [
      "Track completion rates, response times, and quality audit results.",
      "Review corrective actions and close non-conformances with documented proof.",
      "Finalize steady-state operating rhythm and monthly review protocol.",
    ],
  },
];

const controlPoints = [
  {
    control: "Coverage Control",
    standard: "No missed shift coverage.",
  },
  {
    control: "Quality Control",
    standard: "Measured against pre-approved checklists and thresholds.",
  },
  {
    control: "Communication Control",
    standard: "Single point of contact, daily status, same-day escalation response.",
  },
  {
    control: "Compliance Control",
    standard: "Safety and regulatory requirements validated before go-live.",
  },
];

const firstMonthChecks = [
  "Daily completion report by service area",
  "Open issue log with owner and due date",
  "Weekly quality audit with corrective action review",
  "30-day performance summary and adjustment plan",
];

export default function OperationalTransitionPage() {
  return (
    <div className="min-h-screen bg-[#e9eef5] text-[#0f172a]">
      <SiteHeader />
      <main className="relative isolate">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.45),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_14%,rgba(37,99,235,0.045),transparent_34%),radial-gradient(circle_at_84%_78%,rgba(30,64,175,0.04),transparent_36%)]" />
          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(37,99,235,0.032) 1px, transparent 1px),
                linear-gradient(90deg, rgba(37,99,235,0.032) 1px, transparent 1px)
              `,
              backgroundSize: "30px 30px",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(15,23,42,0.45) 1px, transparent 1px),
                linear-gradient(90deg, rgba(15,23,42,0.45) 1px, transparent 1px)
              `,
              backgroundSize: "12px 12px",
            }}
          />
        </div>

        <section className="relative z-10 overflow-hidden border-b border-[#d1dced] bg-[#edf3f9]/72 py-20 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.5),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.24]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(37,99,235,0.034) 1px, transparent 1px),
                linear-gradient(90deg, rgba(37,99,235,0.034) 1px, transparent 1px)
              `,
              backgroundSize: "30px 30px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(15,23,42,0.42) 1px, transparent 1px),
                linear-gradient(90deg, rgba(15,23,42,0.42) 1px, transparent 1px)
              `,
              backgroundSize: "12px 12px",
            }}
          />
          <Container className="relative z-10 space-y-9">
            <div className="max-w-5xl space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.36em] text-[#2d568f]">
                Operational Transition
              </p>
              <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1] text-[#0b1527] md:text-6xl">
                Vendor Transition Without Service Disruption
              </h1>
              <p className="max-w-[700px] text-[15px] leading-[1.72] text-[#3a4d65]">
                This process removes uncertainty by defining responsibilities, controls,
                and acceptance criteria before go-live. Execution is documented, monitored,
                and reviewed against measurable standards.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="relative border border-[#c4d3e6] bg-[#fdfefe]/92 p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#1c4f8b]/38" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#60728d]">
                    Spec 01
                  </span>
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1f4d83]">
                  Objective
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#33475d]">
                  Replace vendor operations with no loss of control, no gap in coverage,
                  and no decline in cleaning standards.
                </p>
              </div>
              <div className="relative border border-[#c4d3e6] bg-[#fdfefe]/92 p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#1c4f8b]/38" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#60728d]">
                    Spec 02
                  </span>
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1f4d83]">
                  Constraint
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#33475d]">
                  Business operations continue during transition. Service continuity is
                  mandatory in all critical areas.
                </p>
              </div>
              <div className="relative border border-[#c4d3e6] bg-[#fdfefe]/92 p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#1c4f8b]/38" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#60728d]">
                    Spec 03
                  </span>
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1f4d83]">
                  Control Model
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#33475d]">
                  Defined scope, named owners, fixed reporting cadence, and documented
                  corrective actions from day one.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="relative z-10 overflow-hidden border-b border-[#d5deea] bg-[#f1f6fc]/82 py-20 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(37,99,235,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(37,99,235,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "30px 30px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.028]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(15,23,42,0.34) 1px, transparent 1px),
                linear-gradient(90deg, rgba(15,23,42,0.34) 1px, transparent 1px)
              `,
              backgroundSize: "12px 12px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(233,238,245,0.78)_0%,rgba(233,238,245,0)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(233,238,245,0)_0%,rgba(233,238,245,0.82)_100%)]"
          />
          <Container className="relative z-10 space-y-12">
            <h2 className="text-4xl font-semibold leading-[1.08] text-[#0f172a] md:text-5xl">
              Transition Protocol
            </h2>
            <div className="space-y-4">
              {transitionPhases.map((phase, index) => (
                <article
                  key={phase.phase}
                  className="relative overflow-hidden border border-[#c4d2e3] bg-[#f8fbff]/92 p-6 md:p-8"
                >
                  <div className="absolute left-0 top-0 h-full w-px bg-[#1c4f8b]/28" />
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5f7290]">
                        Phase {index + 1}
                      </p>
                      <h3 className="text-2xl font-semibold leading-tight text-[#0f172a]">
                        {phase.phase.replace(/^Phase \d+\s-\s/, "")}
                      </h3>
                    </div>
                    <p className="inline-flex w-fit border border-[#cad8e8] bg-[#f2f7fd] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#335f9a]">
                      {phase.window}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="h-px w-10 bg-[#1c4f8b]/28" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#66788f]">
                      Execution Items
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {phase.actions.map((action) => (
                      <li key={action} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#334155]">
                        <span className="mt-2 h-px w-4 shrink-0 bg-[#1c4f8b]/35" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="relative z-10 border-b border-[#d5deea] bg-[#e9eef5] py-20 md:py-24">
          <Container className="space-y-10">
            <h2 className="text-4xl font-semibold leading-[1.08] text-[#0f172a] md:text-5xl">
              Active Controls During Transition
            </h2>
            <div className="overflow-x-auto border border-[#c9d6e7] bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead className="border-b border-[#c9d6e7] bg-[#edf3fb]">
                  <tr>
                    <th className="px-6 py-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#315b95]">
                      Control
                    </th>
                    <th className="px-6 py-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#315b95]">
                      Operational Standard
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {controlPoints.map((item, index) => (
                    <tr
                      key={item.control}
                      className="border-b border-[#dce6f2] last:border-b-0 odd:bg-white even:bg-[#f9fbfe]"
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-[#0f172a]">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5f7290]">
                            C{index + 1}
                          </span>
                          <span>{item.control}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-[15px] leading-relaxed text-[#334155]">
                        {item.standard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <section className="relative z-10 overflow-hidden bg-[#08183f] py-20 text-white md:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(30,41,59,0.4),transparent_62%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.22)_0%,rgba(2,6,23,0.68)_100%)]"
          />
          <Container className="relative z-10 space-y-10">
            <h2 className="text-4xl font-semibold leading-[1.08] text-white md:text-5xl">
              First 30 Days: Required Outputs
            </h2>
            <ul className="space-y-1">
              {firstMonthChecks.map((check, index) => (
                <li
                  key={check}
                  className="flex items-start gap-4 border-b border-white/16 py-5 transition-colors duration-200 hover:bg-white/[0.03] last:border-b-0"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#c1ddff]/45 text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-[rgba(255,255,255,0.86)]">
                    {check}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="text-[14px] font-medium leading-relaxed text-[rgba(255,255,255,0.96)]">
                This is the standard your operation moves to from day one.
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[rgba(255,255,255,0.76)]">
                Defined. Measured. Accountable.
              </p>
              <div className="mt-6 space-y-4">
                <h3 className="text-2xl font-semibold leading-tight text-[rgba(255,255,255,0.96)]">
                  Start with a structured assessment.
                </h3>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 rounded-none bg-white px-10 text-[#0f172a] hover:bg-[#f1f5f9]"
                  >
                    <a href="/site-assessment">Request a Consultation</a>
                  </Button>
                  <Button
                    asChild
                    variant="secondary"
                    size="lg"
                    className="h-12 rounded-none border-white/40 px-10 text-white hover:bg-white/10"
                  >
                    <a href="tel:9733359600">Call 973-335-9600</a>
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
