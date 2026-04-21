import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function TransitionMicroSection() {
  return (
    <section className="border-b border-[#d5deea] bg-[#e9eef5] py-6 md:py-9">
      <Container>
        <div className="max-w-xl space-y-3">
          <span className="block h-px w-24 bg-[#1c4f8b]/25" />
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#1c4f8b]/85">
            Transition Control
          </p>
          <h2 className="text-balance text-3xl font-semibold leading-[1.12] text-[#0f172a] md:text-4xl">
            Vendor transitions executed without disruption.
          </h2>
          <p className="text-[15px] leading-relaxed text-[#475569]">
            No downtime. No coverage gaps. No performance decline.
          </p>
          <Button asChild size="lg" className="h-12 rounded-none px-10 text-sm font-bold uppercase tracking-[0.09em]">
            <a href="/vendor-transition">Review Transition Protocol</a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
