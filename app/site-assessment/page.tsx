"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const INDUSTRY_OPTIONS = [
  "Warehouse / Distribution",
  "Manufacturing",
  "Office Building",
  "Retail",
  "Healthcare Facility",
  "School / Campus",
  "Industrial Site",
  "Other",
] as const;

const SIZE_OPTIONS = [
  "Under 5,000 sq ft",
  "5,000 - 20,000 sq ft",
  "20,000 - 100,000 sq ft",
  "100,000+ sq ft",
] as const;

const SERVICE_OPTIONS = [
  "Routine Cleaning",
  "Deep Cleaning",
  "Post-Construction Cleaning",
  "Floor Care / Maintenance",
  "Industrial Cleaning",
  "Not sure yet",
] as const;

const FREQUENCY_OPTIONS = [
  "One-time service",
  "Weekly",
  "Multiple times per week",
  "Daily",
  "Not sure yet",
] as const;

const TIMELINE_OPTIONS = [
  "ASAP",
  "Within 2 weeks",
  "This month",
  "Just exploring options",
] as const;

const PLACEHOLDER_API_ENDPOINT = "/api/site-assessment";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  industry: string;
  facilitySize: string;
  serviceTypes: string[];
  frequency: string;
  timeline: string;
};

const INITIAL_FORM_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  industry: "",
  facilitySize: "",
  serviceTypes: [],
  frequency: "",
  timeline: "",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function SiteAssessmentPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const serviceTypeSet = useMemo(() => new Set(form.serviceTypes), [form.serviceTypes]);

  const handleServiceTypeToggle = (serviceType: string) => {
    setForm((current) => {
      const hasServiceType = current.serviceTypes.includes(serviceType);
      return {
        ...current,
        serviceTypes: hasServiceType
          ? current.serviceTypes.filter((item) => item !== serviceType)
          : [...current.serviceTypes, serviceType],
      };
    });
  };

  const validateForm = () => {
    if (!form.fullName.trim()) {
      return "Full Name is required.";
    }
    if (!form.email.trim()) {
      return "Email Address is required.";
    }
    if (!isValidEmail(form.email)) {
      return "Please provide a valid email address.";
    }
    if (!form.phone.trim()) {
      return "Phone Number is required.";
    }
    return "";
  };

  const submitToPlaceholderEndpoint = async (payload: FormState) => {
    try {
      const response = await fetch(PLACEHOLDER_API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // Placeholder behavior: allow success when endpoint is not wired yet.
      if (response.ok || response.status === 404 || response.status === 405) {
        return;
      }

      throw new Error("Unexpected response from server.");
    } catch (requestError) {
      // Placeholder behavior: keep UX unblocked until backend is connected.
      console.error("Assessment request placeholder submit failed:", requestError);
      return;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSuccess(false);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    await submitToPlaceholderEndpoint(form);
    setIsSubmitting(false);
    setIsSuccess(true);
    setForm(INITIAL_FORM_STATE);
  };

  return (
    <main className="min-h-screen bg-[#060b14] text-[#e2e8f0]">
      <header className="border-b border-[#1e293b] bg-[#020617]/95 backdrop-blur">
        <Container className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f8fafc] transition-colors hover:text-[#93c5fd]"
          >
            AmeriCorp
          </Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Site">
            <Link
              href="/"
              className="text-sm text-[#cbd5e1] transition-colors hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/#services"
              className="text-sm text-[#cbd5e1] transition-colors hover:text-white"
            >
              Services
            </Link>
            <Link
              href="/#contact"
              className="text-sm text-[#cbd5e1] transition-colors hover:text-white"
            >
              Contact
            </Link>
          </nav>
          <Button asChild className="h-10 rounded-none px-5 text-xs font-semibold uppercase tracking-[0.14em]">
            <Link href="/site-assessment" target="_blank" rel="noopener noreferrer">
              Request Consultation
            </Link>
          </Button>
        </Container>
      </header>
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(30,41,59,0.45),transparent_58%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.2)_0%,rgba(2,6,23,0.88)_100%)]" />
        <Container className="relative z-10">
          <div className="mx-auto w-full max-w-3xl space-y-8 rounded-2xl border border-[#334155] bg-[#0b1322]/90 p-6 shadow-[0_30px_80px_rgba(2,6,23,0.65)] sm:p-8 lg:p-10">
            <div className="space-y-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#60a5fa]">
                Site Assessment
              </p>
              <h1 className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Precision starts with a proper assessment.
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#94a3b8] sm:text-base">
                Tell us about your facility. We&apos;ll evaluate and recommend the right
                cleaning system.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Full Name *</span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, fullName: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                    placeholder="Enter your full name"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Email Address *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, email: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                    placeholder="name@company.com"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Phone Number *</span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, phone: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                    placeholder="(000) 000-0000"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Industry / Facility Type</span>
                  <select
                    name="industry"
                    value={form.industry}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, industry: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                  >
                    <option value="">Select facility type</option>
                    {INDUSTRY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Facility Size (sq ft)</span>
                  <select
                    name="facilitySize"
                    value={form.facilitySize}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, facilitySize: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                  >
                    <option value="">Select facility size</option>
                    {SIZE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <fieldset className="space-y-3 sm:col-span-2">
                  <legend className="text-sm font-medium text-[#cbd5e1]">
                    Service Type Needed
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {SERVICE_OPTIONS.map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-3 rounded-lg border border-[#334155] bg-[#0f172a] px-3 py-2 text-sm text-[#cbd5e1]"
                      >
                        <input
                          type="checkbox"
                          checked={serviceTypeSet.has(option)}
                          onChange={() => handleServiceTypeToggle(option)}
                          className="h-4 w-4 rounded border-[#475569] bg-[#020617] accent-[#60a5fa]"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Frequency</span>
                  <select
                    name="frequency"
                    value={form.frequency}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, frequency: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                  >
                    <option value="">Select frequency</option>
                    {FREQUENCY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-[#cbd5e1]">Timeline</span>
                  <select
                    name="timeline"
                    value={form.timeline}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, timeline: event.target.value }))
                    }
                    className="h-12 w-full rounded-lg border border-[#334155] bg-[#0f172a] px-4 text-sm text-white outline-none transition focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1d4ed8]/40"
                  >
                    <option value="">Select timeline</option>
                    {TIMELINE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-lg border border-[#7f1d1d] bg-[#450a0a]/40 px-4 py-3 text-sm text-[#fecaca]"
                >
                  {error}
                </p>
              ) : null}

              {isSuccess ? (
                <p
                  role="status"
                  className="rounded-lg border border-[#14532d] bg-[#052e16]/40 px-4 py-3 text-sm text-[#bbf7d0]"
                >
                  Assessment request received. Our team will contact you shortly.
                </p>
              ) : null}

              <div className="flex justify-center pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 rounded-lg bg-[#e2e8f0] px-8 text-sm font-semibold uppercase tracking-[0.12em] text-[#0f172a] hover:bg-white"
                >
                  {isSubmitting ? "Submitting..." : "Schedule My Assessment"}
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </section>
    </main>
  );
}
