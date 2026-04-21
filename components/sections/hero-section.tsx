import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#d5deea] bg-[#e9eef5] py-24 md:py-32">
      <div className="industrial-grid absolute inset-0 z-0 opacity-[1]" />
      <div className="grid-drift absolute inset-0 z-0 opacity-[0.507]" />
      <div className="ambient-layer pointer-events-none absolute -top-24 right-[-12%] z-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(28,79,139,0.203),transparent_62%)]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_rgba(28,79,139,0.203),transparent_72%)]" />
      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal className="space-y-10">
            <div className="inline-flex items-center gap-3 border-l-2 border-[#1c4f8b] pl-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1c4f8b]">
                Premium Commercial Maintenance
              </p>
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.1] text-[#0f172a] md:text-7xl">
              Facility Cleaning. Engineered for Performance.
            </h1>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-[#475569]">
              AmeriCorp designs and operates structured service programs for facilities
              where consistency, compliance, and execution cannot fail.
            </p>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-[#5f6f82]">
              We manage performance across every square foot so your team isn&apos;t
              chasing vendors, correcting issues, or risking standards.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-14 rounded-none bg-[#0f172a] px-10 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-[#1c4f8b]">
                <a href="#services">Explore Service Programs</a>
              </Button>
              <Button asChild variant="secondary" size="lg" className="h-14 rounded-none border-2 border-[#0f172a] px-10 text-sm font-bold uppercase tracking-widest text-[#0f172a] transition-all hover:bg-[#0f172a] hover:text-white">
                <a href="/site-assessment" target="_blank" rel="noopener noreferrer">
                  Request a Consultation
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="relative z-10 border border-[#e2e8f0] bg-white p-10 shadow-[40px_40px_0px_-10px_rgba(28,79,139,0.039)]">
              <div className="absolute -left-4 -top-4 h-12 w-12 border-l-2 border-t-2 border-[#1c4f8b]/26" />
              <h2 className="text-2xl font-semibold text-[#0f172a]">Operational Confidence</h2>
              <ul className="mt-8 space-y-6">
                {[
                  "Managed programs aligned to your business goals",
                  "Quality assurance and safety-driven execution",
                  "Environmentally responsible cleaning standards",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-[15px] leading-relaxed text-[#475569]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#1c4f8b]" />
                    {item === "Environmentally responsible cleaning standards" ? (
                      <span>
                        <span className="text-[#1e3a8a]">Environmentally responsible</span>{" "}
                        cleaning standards
                      </span>
                    ) : (
                      <span>{item}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 border-b-2 border-r-2 border-[#1c4f8b]/13" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
