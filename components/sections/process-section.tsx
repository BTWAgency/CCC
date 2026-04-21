import { processSteps } from "@/lib/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function ProcessSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-32 md:py-40">
      <div className="grid-drift absolute inset-0 z-0 opacity-[0.195]" />
      <Container className="relative z-10 space-y-24">
        <SectionHeading
          eyebrow="How We Work"
          title="A disciplined process that keeps your standards consistent."
          description="Every engagement is managed with clear accountability, transparent communication, and a focus on outcomes."
        />

        <ol className="grid gap-x-16 gap-y-16 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <li className="group flex gap-10">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-[#e2e8f0] bg-white text-lg font-bold text-[#0f172a] transition-all duration-500 group-hover:border-[#1c4f8b] group-hover:bg-[#0f172a] group-hover:text-white">
                  <span className="relative z-10">0{index + 1}</span>
                  <div className="absolute -bottom-2 -right-2 -z-10 h-full w-full border border-[#e2e8f0] transition-all duration-500 group-hover:bottom-0 group-hover:right-0 group-hover:opacity-0" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-[#0f172a]">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#475569]">{step.detail}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
