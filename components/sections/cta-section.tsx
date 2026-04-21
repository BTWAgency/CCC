import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/reveal";

export function CtaSection() {
  return (
    <section id="contact" className="bg-white py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden border border-[#102652] bg-[#08183f] px-8 py-16 text-center text-white md:px-20 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_-6%,rgba(255,255,255,0.055),transparent_62%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.025)_0%,transparent_32%,transparent_68%,rgba(0,0,0,0.18)_100%)]"
            />
            <div
              aria-hidden="true"
              className="premium-noise pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
            />

            <div className="relative">
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#c1ddff]">
                Go Cleaner with AmeriCorp
              </p>
              <h2 className="mx-auto mt-6 max-w-3xl text-balance text-3xl font-semibold leading-tight md:text-5xl">
                Let&apos;s discuss how our services support your business objectives.
              </h2>
              <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-8 text-[#d6dfeb]">
                Headquarters: 111 Canfield Ave, Suite A14, Randolph, NJ 07869
                <br />
                Office: 973-335-9600
              </p>
              <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-none bg-white px-10 text-[#0f172a] hover:bg-[#f1f5f9]"
                >
                  <a href="tel:9733359600">Call 973-335-9600</a>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="h-12 rounded-none border-white/40 px-10 text-white hover:bg-white/10"
                >
                  <a href="mailto:info@acpeople.com">Email AmeriCorp</a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
