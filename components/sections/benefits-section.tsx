import { benefits } from "@/lib/site-content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/reveal";

export function BenefitsSection() {
  return (
    <section id="standards" className="relative border-y border-[#d5deea] bg-[#e9eef5] py-32 md:py-48">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.18),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.07),transparent_34%),radial-gradient(circle_at_84%_74%,rgba(30,64,175,0.05),transparent_36%)]" />
        <div
          className="absolute inset-0 opacity-[0.26]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(37,99,235,0.038) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37,99,235,0.038) 1px, transparent 1px)
            `,
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15,23,42,0.6) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15,23,42,0.6) 1px, transparent 1px)
            `,
            backgroundSize: "12px 12px",
          }}
        />
        <div className="absolute left-[12%] top-[24%] h-px w-36 bg-[#3b82f6]/15" />
        <div className="absolute left-[58%] top-[31%] h-px w-24 bg-[#3b82f6]/15" />
        <div className="absolute left-[74%] top-[72%] h-px w-28 bg-[#3b82f6]/12" />
        <div className="absolute left-[16%] top-[62%] h-24 w-px bg-[#3b82f6]/12" />
        <div className="absolute left-[70%] top-[56%] h-20 w-px bg-[#3b82f6]/12" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(30,64,175,0.04),transparent_58%),radial-gradient(circle_at_bottom_right,_rgba(30,64,175,0.05),transparent_54%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_56%,rgba(15,23,42,0.06)_100%)]" />
      </div>
      <Container className="relative z-10">
        <div className="space-y-16 md:space-y-20">
          <div className="max-w-3xl space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1c4f8b]">
              Why AmeriCorp
            </p>
            <h2 className="text-balance text-4xl font-semibold leading-[1.08] text-[#0c1422] md:text-5xl">
              Operational Performance. Managed. Measured. Delivered.
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#475569]">
              AmeriCorp operates as a structured facility services partner, managing
              execution, monitoring performance, and maintaining safe, compliant
              environments at scale.
            </p>
          </div>
          <div className="grid gap-x-12 gap-y-12 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <article className="group space-y-6">
                  <div className="h-px w-12 bg-[#1c4f8b]/20 transition-all duration-500 group-hover:w-full group-hover:bg-[#1c4f8b]/40" />
                  <h3 className="text-xl font-semibold text-[#0f172a]">{benefit.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#475569]">{benefit.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
