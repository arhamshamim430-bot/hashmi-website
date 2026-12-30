import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Star } from 'lucide-react';
import {
  CLINIC_HIGHLIGHTS,
  CLINIC_INFO,
  DOCTORS_TEAM,
  PATIENT_REVIEWS,
} from '@/data/clinicData';
import { GentleReveal, SubtleCard } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Our Doctors & Clinic Standards',
  description:
    'Meet Dr. Uzair Ahmed, Dr. Hiraz Owais (Female Dentist), and Dr. Hamza Waheed at Hashmi Dental Clinic, Block 1 Nazimabad, Karachi.',
};

export default function DoctorsPage() {
  return (
    <div>
      {/* Crisp Light Header */}
      <section className="bg-porcelain-grid border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-18">
          <GentleReveal immediate className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
              Clinical Team
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Dentists remembered for{' '}
              <span className="font-serif font-normal text-teal-800 italic">
                gentleness and clarity.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Our patients frequently recommend our doctors by name — from painless root canals
              and dedicated female dental care to calm first-time consultations.
            </p>
          </GentleReveal>
        </div>
      </section>

      {/* Doctors Editorial Profiles */}
      <section className="bg-clinic-soft-wash border-b border-slate-200">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 lg:py-20">
          {DOCTORS_TEAM.map((doc, idx) => (
            <GentleReveal key={doc.id} delay={idx * 0.05}>
              <SubtleCard className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="grid items-center lg:grid-cols-12">
                  {/* Left Official Clinic Doctor Poster */}
                  <div className="flex items-center justify-center border-b border-slate-200/80 bg-slate-50/70 p-4 sm:p-6 lg:col-span-5 lg:h-full lg:border-r lg:border-b-0">
                    <div className="relative aspect-[10/11] w-full max-w-[400px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                      <Image
                        src={doc.image}
                        alt={`${doc.name} — ${doc.title} at Hashmi Dental Clinic`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 400px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  {/* Right Clinical Profile */}
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                        <div>
                          <h2 className="font-serif text-3xl text-slate-950 italic sm:text-4xl">
                            {doc.name}
                          </h2>
                          <p className="mt-1 text-xs font-bold tracking-wider text-teal-800 uppercase">
                            {doc.role}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                            doc.isFemaleDentist
                              ? 'bg-slate-900 text-white'
                              : 'border border-teal-200 bg-teal-50 text-teal-800'
                          }`}
                        >
                          {doc.specialtyBadge}
                        </span>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {doc.bio}
                      </p>

                      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                        {doc.approachPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-700"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                          Best For:
                        </span>
                        {doc.bestFor.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/book?doctor=${encodeURIComponent(doc.name)}`}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-teal-700 sm:text-sm"
                      >
                        Request {doc.name}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SubtleCard>
            </GentleReveal>
          ))}
        </div>
      </section>

      {/* Standards */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
              Clinical Promise
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Hygiene, Honesty &amp; Calm Care
            </h2>
          </div>

          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
              >
                <span className="font-mono text-xs font-bold text-teal-800">0{idx + 1}</span>
                <h3 className="mt-2 text-base font-bold text-slate-950">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-clinic-soft-wash">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                Verified Google Feedback ({CLINIC_INFO.rating} / 5)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Based on {CLINIC_INFO.reviewCount} patient reviews in Nazimabad.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              Schedule Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PATIENT_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-slate-200 pt-3 text-xs font-semibold text-slate-600">
                  {review.author} · <span className="text-teal-800">{review.doctorMentioned}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
