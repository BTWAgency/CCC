import { trustCredentials, trustStrip } from "@/lib/site-content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/reveal";

export function TrustStrip() {
  return (
    <section
      aria-label="Industries served and certifications"
      className="border-y border-[#102652] bg-[#08183f] py-14 text-white md:py-16"
    >
      <Container className="space-y-10">
        <Reveal>
          <div className="mx-auto max-w-4xl space-y-5 text-center">
            <h2 className="text-balance text-4xl font-semibold leading-tight text-white md:text-5xl">
              Engineered for High-Standard Facilities
            </h2>
            <p className="mx-auto max-w-3xl text-pretty text-lg leading-8 text-[#c4d4ea]">
              Facilities with strict risk, compliance, and uptime requirements demand
              more than routine cleaning. Our structured programs deliver consistent,
              measurable results tailored to each environment.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {trustStrip.map((item) => (
              <div
                key={item}
                className="group relative flex min-h-24 items-center justify-center border border-white/20 bg-white/8 px-5 py-4 text-center shadow-[0_10px_25px_rgba(2,8,24,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c1ddff]/70"
              >
                <div className="absolute left-0 top-0 h-0.5 w-0 bg-[#c1ddff] transition-all duration-300 group-hover:w-full" />
                <p className="text-[15px] font-semibold leading-tight text-[#eef5ff]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="relative overflow-hidden border-y border-white/20 py-6"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
              maskImage:
                "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
            }}
          >
            <div className="absolute inset-0 opacity-35 [background-size:40px_40px] [background-image:linear-gradient(rgba(47,107,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(47,107,255,0.06)_1px,transparent_1px)]" />

            <div className="relative flex items-center gap-4">
              <div className="relative h-[2px] flex-1 bg-[#c1ddff] after:absolute after:inset-y-0 after:right-0 after:w-14 after:bg-[#c1ddff]" />
              <p className="text-center text-[19px] font-semibold uppercase tracking-[0.2em] text-[#e8f2ff] md:text-[22px]">
                Certified · Compliant · Fully Covered
              </p>
              <div className="relative h-[2px] flex-1 bg-[#c1ddff] after:absolute after:inset-y-0 after:left-0 after:w-14 after:bg-[#c1ddff]" />
            </div>

            <div className="relative mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#c4d4ea]">
              {trustCredentials.map((item, index) => (
                <span key={item} className="inline-flex items-center">
                  {item
                    .replace(" Certified", "")
                    .replace(" Compliant", "")
                    .replace(" Registered", "")
                    .replace("Fully Bonded", "BONDED")
                    .replace("$5M Coverage", "$5M")}
                  {index < trustCredentials.length - 1 ? (
                    <span className="mx-2 text-[#c1ddff]">|</span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
