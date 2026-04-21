import { testimonials } from "@/lib/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function ProofSection() {
  return (
    <section id="industries" className="relative overflow-hidden border-y border-[#d5deea] bg-[#e9eef5] py-24 md:py-32">
      <div className="industrial-grid absolute inset-0 z-0" />
      <div className="grid-drift absolute inset-0 z-0 opacity-[0.585]" />
      <div className="ambient-layer pointer-events-none absolute -top-20 -right-24 z-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,_rgba(28,79,139,0.156),transparent_64%)]" />
      <div className="ambient-layer-reverse pointer-events-none absolute -bottom-24 -left-20 z-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,_rgba(28,79,139,0.156),transparent_64%)]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,_rgba(28,79,139,0.156),transparent_68%)]" />
      <Container className="relative z-10 space-y-20">
        <SectionHeading
          eyebrow="Trusted Outcomes"
          title="Customers stay with service partners that make operations easier."
          description="Our teams are committed to delivering a dependable, high-touch experience across every facility we serve."
          align="center"
          className="mx-auto"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal key={item.author} delay={index * 0.05}>
              <figure className="relative h-full border border-[#e2e8f0] bg-white p-10 md:p-14">
                <span className="absolute left-6 top-6 text-6xl font-serif text-[#1c4f8b]/10 leading-none">&ldquo;</span>
                <blockquote className="relative z-10 text-pretty text-lg leading-9 text-[#1e293b]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <div className="h-px w-8 bg-[#1c4f8b]/30" />
                  <div>
                    <p className="font-semibold text-[#0f172a]">{item.author}</p>
                    <p className="text-sm tracking-wide text-[#64748b]">{item.company}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
