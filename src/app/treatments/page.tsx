import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CreditCard, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, PATIENT_FAQS } from '@/data/clinicData';
import { GentleReveal } from '@/components/MotionPrimitives';
import { TreatmentsExplorer } from '@/components/TreatmentsExplorer';
import { FaqAccordion } from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Treatments & Patient Guide',
  description:
    'Explore painless root canals, dental checkups, fillings, family care, scaling, whitening, crowns, and extractions at Hashmi Dental Clinic, Nazimabad.',
};

export default function TreatmentsPage() {
  return (
    <div>
      <section className="bg-porcelain-grid border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-18">
          <GentleReveal immediate className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
              Patient Care Guide
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Dental treatments explained{' '}
              <span className="font-serif font-normal text-teal-800 italic">without jargon.</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Understanding what happens in the dental chair takes away half the worry. Explore our
              services below to see symptoms, visit length, and how we keep every procedure gentle.
            </p>
          </GentleReveal>
        </div>
      </section>

      <section className="bg-clinic-soft-wash border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <TreatmentsExplorer />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">
          <GentleReveal className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 shadow-xs">
            <CreditCard className="h-5 w-5 text-teal-700" />
            <h2 className="mt-3 text-lg font-bold text-slate-950">
              {CLINIC_INFO.paypakOffer.headline}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {CLINIC_INFO.paypakOffer.details} Let reception know before billing to apply your
              in-store discount.
            </p>
          </GentleReveal>

          <GentleReveal delay={0.05} className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 shadow-xs">
            <ShieldCheck className="h-5 w-5 text-teal-700" />
            <h2 className="mt-3 text-lg font-bold text-slate-950">
              Transparent Guidance Before Treatment
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Your dentist walks through every finding and shares clear, reasonable pricing upfront
              before any procedure starts.
            </p>
          </GentleReveal>
        </div>
      </section>

      <section className="bg-clinic-soft-wash">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <GentleReveal className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Appointments, painless root canals, female dentist availability, and Nazimabad hours.
            </p>
          </GentleReveal>

          <FaqAccordion items={PATIENT_FAQS} />

          <div className="mt-10 text-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
            >
              Schedule Your Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
