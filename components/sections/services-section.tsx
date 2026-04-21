import { services } from "@/lib/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-32 md:py-40">
      <div className="grid-drift absolute inset-0 z-0 opacity-[0.195]" />
      <Container className="relative z-10 space-y-24">
        <SectionHeading
          eyebrow="Our Services"
          title="Customizable service plans for every operational priority."
          description="From daily cleaning to emergency response, our teams deliver disciplined execution and consistently high standards."
        />

        <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.03}>
              <article className="group relative h-full border border-[#e2e8f0] bg-white p-10 transition-all duration-500 hover:border-[#1c4f8b]/30">
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#1c4f8b] transition-all duration-500 group-hover:w-full" />
                <h3 className="text-2xl font-semibold text-[#0f172a]">{service.title}</h3>
                <p className="mt-6 text-[15px] leading-relaxed text-[#475569]">{service.description}</p>
                <div className="mt-10 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#1c4f8b] opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span>Learn More</span>
                  <div className="h-px w-6 bg-[#1c4f8b]" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
