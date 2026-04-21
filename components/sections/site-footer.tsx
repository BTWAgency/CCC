import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="bg-[#f8fafc] py-10">
      <Container className="flex flex-col gap-4 text-sm text-[#64748b] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} AmeriCorp. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a href="#" className="transition-colors hover:text-[#0f172a]">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-[#0f172a]">
            Terms of Service
          </a>
          <a href="#" className="transition-colors hover:text-[#0f172a]">
            Careers
          </a>
        </div>
      </Container>
    </footer>
  );
}
