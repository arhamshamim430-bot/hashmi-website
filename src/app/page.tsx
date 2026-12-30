import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  CLINIC_HIGHLIGHTS,
  CLINIC_INFO,
  DOCTORS_TEAM,
  PATIENT_FAQS,
  PATIENT_REVIEWS,
} from '@/data/clinicData';
import {
  AnimatedCounter,
  GentleReveal,
  ScrollLiftStage,
  SubtleCard,
} from '@/components/MotionPrimitives';
import { LiveClinicBadge } from '@/components/LiveClinicBadge';
import { InteractiveDentalSymptomChecker } from '@/components/InteractiveDentalSymptomChecker';
import { InteractiveTreatmentShowcase } from '@/components/InteractiveTreatmentShowcase';
import { FaqAccordion } from '@/components/FaqAccordion';

const VISIT_STEPS = [
  {
    step: '01',
    title: 'Listen & Explain First',
    desc: 'Before touching an instrument, your doctor listens to your concern, examines gently, and explains options with clear pricing.',
  },
  {
    step: '02',
    title: 'Painless Comfort Protocol',
    desc: 'Effective local numbing and calm pacing ensure even root canals and fillings feel comfortable for nervous & first-time visitors.',
  },
  {
    step: '03',
    title: 'Clear Aftercare & Fair Billing',
    desc: 'Leave with easy home-care instructions — plus Flat 25% Off on your entire bill (except deals) when paying with PayPak.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION (CRISP WHITE + SUBTLE ARCHITECTURAL GRID) */}
      <section className="bg-porcelain-grid relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-teal-500/[0.06] blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left Copy */}
          <GentleReveal immediate className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <LiveClinicBadge />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {CLINIC_INFO.rating} / 5 ({CLINIC_INFO.reviewCount} Google Reviews)
              </span>
            </div>

            <h1 className="text-4xl leading-[1.06] font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[54px]">
              Modern, painless dentistry{' '}
              <span className="font-serif font-normal text-teal-800 italic">
                built on patient trust.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              At <strong className="font-semibold text-slate-950">{CLINIC_INFO.name}</strong>,
              every visit is calm, hygienic, and clearly explained — from painless root canals with
              Dr. Uzair and gentle first-time care with Dr. Hamza to dedicated female care with Dr.
              Hiraz.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal-800"
              >
                Schedule Appointment
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-700 hover:bg-teal-50/40"
              >
                <MessageCircle className="h-4 w-4 text-teal-700" />
                WhatsApp {CLINIC_INFO.phoneDisplay}
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Timings
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950">11:00 AM – 11:00 PM</p>
                <p className="text-xs text-slate-500">Mon – Sat · Sun Closed</p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Female Dentist
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950">Dr. Hiraz Available</p>
                <p className="text-xs text-slate-500">Kind &amp; soft-spoken care</p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Nazimabad Block 1
                </p>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:underline"
                >
                  Near Al Hasan Chowk
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="text-xs text-slate-500">Plot 1K 4, Karachi</p>
              </div>
            </div>
          </GentleReveal>

          {/* Right Scroll-Lifted Visual */}
          <GentleReveal immediate delay={0.08} className="lg:col-span-6">
            <ScrollLiftStage>
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/[0.06]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[20px]">
                  <Image
                    src="/images/clinic-hero.jpg"
                    alt="Modern sunlit dental treatment room at Hashmi Dental Clinic"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 text-slate-900 shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-2.5 text-xs">
                      <Clock className="h-4 w-4 shrink-0 text-teal-700" />
                      <span>
                        <strong className="text-slate-950">Appointments recommended</strong> — avoid
                        walk-in waiting times
                      </span>
                    </div>
                    <Link
                      href="/book"
                      className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                    >
                      Book Slot →
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollLiftStage>
          </GentleReveal>
        </div>
      </section>

      {/* SOFT PEARL WASH: METRICS + INTERACTIVE SYMPTOM FINDER */}
      <section className="bg-clinic-soft-wash border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-22">
          {/* High-Contrast White Metric Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            <SubtleCard className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <p className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                <AnimatedCounter value={4.9} decimals={1} />
                <span className="ml-1 text-amber-500">★</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">Google Rating</p>
            </SubtleCard>
            <SubtleCard className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <p className="text-3xl font-extrabold tracking-tight text-teal-800 sm:text-4xl">
                <AnimatedCounter value={22} />
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">Verified Patient Reviews</p>
            </SubtleCard>
            <SubtleCard className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <p className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                <AnimatedCounter value={25} suffix="%" />
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">PayPak Card Off (In-Store)</p>
            </SubtleCard>
            <SubtleCard className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <p className="text-3xl font-extrabold tracking-tight text-teal-800 sm:text-4xl">
                <AnimatedCounter value={3} />
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Dentists (Incl. Female Doctor)
              </p>
            </SubtleCard>
          </div>

          {/* Interactive Symptom & Dental Arch Guide */}
          <GentleReveal className="mt-14 mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Patient Guide
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Not sure which treatment you need?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Tap what you are experiencing to see what it usually means, how we keep it
                painless, and which dentist at our Nazimabad clinic fits best.
              </p>
            </div>
          </GentleReveal>

          <GentleReveal delay={0.05}>
            <InteractiveDentalSymptomChecker />
          </GentleReveal>
        </div>
      </section>

      {/* CLINICAL STANDARDS + 3-STEP VISIT JOURNEY (CRISP WHITE) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-22">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <GentleReveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/[0.05]">
                <div className="relative h-full w-full overflow-hidden rounded-[20px]">
                  <Image
                    src="/images/clinic-lounge.jpg"
                    alt="Consultation lounge at Hashmi Dental Clinic"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>
            </GentleReveal>

            <GentleReveal delay={0.06} className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                Why Families Trust Us
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Hygiene, honest advice, and zero-fear dental visits.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {CLINIC_HIGHLIGHTS.map((item, idx) => (
                  <SubtleCard
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-2xs transition-colors hover:bg-white"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </SubtleCard>
                ))}
              </div>
            </GentleReveal>
          </div>

          {/* 3-Step Patient Journey */}
          <GentleReveal delay={0.08} className="mt-16">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-7 shadow-xs sm:p-10">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                    How Every Visit Works
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-950">
                    Built especially for first-time &amp; nervous patients
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800">
                  <ShieldCheck className="h-4 w-4 text-teal-700" />
                  Zero-pressure consultation
                </span>
              </div>

              <div className="mt-7 grid gap-6 md:grid-cols-3">
                {VISIT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
                  >
                    <span className="font-mono text-xs font-bold text-teal-800">
                      STEP {item.step}
                    </span>
                    <h4 className="mt-1.5 text-lg font-bold text-slate-950">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </GentleReveal>
        </div>
      </section>

      {/* INTERACTIVE TREATMENT EXPLORER (SOFT PEARL WASH) */}
      <section className="bg-clinic-soft-wash border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-22">
          <GentleReveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                Treatments &amp; Care Guide
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Every dental procedure explained simply.
              </h2>
            </div>
            <Link
              href="/treatments"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-2xs transition-colors hover:border-slate-900"
            >
              View All 8 Treatments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </GentleReveal>

          <GentleReveal delay={0.05}>
            <InteractiveTreatmentShowcase />
          </GentleReveal>
        </div>
      </section>

      {/* MEET OUR DOCTORS (CRISP WHITE) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-22">
          <GentleReveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                Trusted Clinical Team
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Doctors remembered by name in patient reviews.
              </h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-teal-800"
            >
              Full Doctor Profiles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </GentleReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {DOCTORS_TEAM.map((doc, idx) => (
              <GentleReveal key={doc.id} delay={idx * 0.05}>
                <SubtleCard className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-lg">
                  <div>
                    {/* Official Clinic Doctor Poster (bottom booking bar cleanly removed) */}
                    <div className="relative aspect-[10/11] w-full overflow-hidden border-b border-slate-200/80 bg-white">
                      <Image
                        src={doc.image}
                        alt={`${doc.name} — ${doc.title} at Hashmi Dental Clinic`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    {/* Doctor Details */}
                    <div className="p-6 pb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif text-[26px] leading-tight text-slate-950 italic">
                          {doc.name}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase ${
                            doc.isFemaleDentist
                              ? 'bg-slate-900 text-white'
                              : 'border border-teal-200 bg-teal-50 text-teal-800'
                          }`}
                        >
                          {doc.isFemaleDentist ? 'Female Dentist' : doc.title}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-bold tracking-wide text-teal-800 uppercase">
                        {doc.specialtyBadge}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{doc.bio}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="border-t border-slate-200/80 pt-4">
                      <Link
                        href={`/book?doctor=${encodeURIComponent(doc.name)}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                      >
                        Book with {doc.name}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </SubtleCard>
              </GentleReveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS + CRISP PAYPAK PRIVILEGE CARD (SOFT PEARL WASH) */}
      <section className="bg-clinic-soft-wash border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-22">
          <GentleReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                Verified Google Feedback
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Why patients recommend Hashmi Dental Clinic.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-2xs">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span>{CLINIC_INFO.rating} / 5</span>
              <span className="text-slate-400">({CLINIC_INFO.reviewCount} reviews)</span>
            </div>
          </GentleReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PATIENT_REVIEWS.map((review, idx) => (
              <GentleReveal key={review.id} delay={idx * 0.05}>
                <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wide text-teal-800 uppercase">
                        {review.tag}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star key={n} className="h-3 w-3 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs">
                    <span className="font-bold text-slate-950">{review.author}</span>
                    <span className="font-semibold text-teal-800">{review.doctorMentioned}</span>
                  </footer>
                </blockquote>
              </GentleReveal>
            ))}
          </div>

          {/* Crisp White High-Contrast PayPak Privilege Card */}
          <GentleReveal delay={0.08} className="mt-10">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-md shadow-slate-900/[0.04] sm:flex-row sm:items-center sm:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-200">
                  <CreditCard className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                    In-Store Card Privilege
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-950">
                    {CLINIC_INFO.paypakOffer.headline}
                  </p>
                  <p className="mt-1 max-w-2xl text-sm text-slate-600">
                    {CLINIC_INFO.paypakOffer.details}
                  </p>
                </div>
              </div>
              <Link
                href="/book"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                Schedule Visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </GentleReveal>
        </div>
      </section>

      {/* FAQS & LOCATION (CRISP WHITE) */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-22">
          <div className="grid gap-12 lg:grid-cols-12">
            <GentleReveal className="space-y-5 lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
                Patient Answers
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                Helpful answers before you visit.
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Everything about painless root canals, female dentist availability, Nazimabad
                timings, and walk-in wait policies.
              </p>

              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  <div className="text-sm">
                    <p className="font-bold text-slate-950">{CLINIC_INFO.fullName}</p>
                    <p className="mt-1 text-slate-600">{CLINIC_INFO.address}</p>
                    <a
                      href={CLINIC_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:underline"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </GentleReveal>

            <GentleReveal delay={0.06} className="lg:col-span-7">
              <FaqAccordion items={PATIENT_FAQS} />
            </GentleReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
