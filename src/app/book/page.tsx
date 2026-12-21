import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import { CLINIC_INFO } from '@/data/clinicData';
import { GentleReveal } from '@/components/MotionPrimitives';
import { LiveClinicBadge } from '@/components/LiveClinicBadge';
import { AppointmentForm } from '@/components/AppointmentForm';

export const metadata: Metadata = {
  title: 'Book Appointment & Visit',
  description:
    'Schedule your dental appointment at Hashmi Dental Clinic, Plot 1K 4, Near Al Hasan Chowk, Block 1 Nazimabad, Karachi. Call or WhatsApp 0310 0109763.',
};

export default function BookPage() {
  return (
    <div>
      <section className="bg-porcelain-grid border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <GentleReveal immediate className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <LiveClinicBadge />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Schedule your{' '}
              <span className="font-serif font-normal text-teal-800 italic">Nazimabad visit.</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              {CLINIC_INFO.bookingPolicy}
            </p>
          </GentleReveal>
        </div>
      </section>

      <section className="bg-clinic-soft-wash">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                    Loading appointment form...
                  </div>
                }
              >
                <AppointmentForm />
              </Suspense>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm">
                <h2 className="text-lg font-bold text-slate-950">Clinic Location &amp; Hours</h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div>
                      <p className="font-bold text-slate-950">Address</p>
                      <p className="mt-0.5 leading-relaxed text-slate-600">{CLINIC_INFO.address}</p>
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

                  <div className="flex items-start gap-3 border-t border-slate-200 pt-5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div>
                      <p className="font-bold text-slate-950">Hours</p>
                      <p className="mt-0.5 text-slate-600">{CLINIC_INFO.timings.weekdays}</p>
                      <p className="text-xs font-medium text-slate-500">
                        {CLINIC_INFO.timings.sunday}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-200 pt-5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div className="w-full">
                      <p className="font-bold text-slate-950">Phone &amp; WhatsApp</p>
                      <p className="mt-0.5 text-slate-600">{CLINIC_INFO.phoneDisplay}</p>
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-50"
                        >
                          <Phone className="h-3.5 w-3.5 text-teal-700" />
                          Call Clinic
                        </a>
                        <a
                          href={CLINIC_INFO.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-teal-800 uppercase">
                  <CreditCard className="h-4 w-4" />
                  {CLINIC_INFO.paypakOffer.headline}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {CLINIC_INFO.paypakOffer.details}
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-3 text-xs font-semibold text-slate-900">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  <span>
                    {CLINIC_INFO.rating} / 5 Google Rating ({CLINIC_INFO.reviewCount} Reviews)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
