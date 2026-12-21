import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin, Phone, Star } from 'lucide-react';
import { CLINIC_INFO } from '@/data/clinicData';
import { BrandMark } from '@/components/BrandMark';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-5">
            <BrandMark />
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Thoughtful, gentle dentistry for families in Block 1 Nazimabad — built around clear
              communication, painless root canals, and clinical hygiene.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>
                {CLINIC_INFO.rating} / 5 on Google ({CLINIC_INFO.reviewCount} patient reviews)
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              Clinic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-teal-800">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="transition-colors hover:text-teal-800">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="transition-colors hover:text-teal-800">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link href="/book" className="transition-colors hover:text-teal-800">
                  Book Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="font-semibold text-slate-900">Mon – Sat</p>
                  <p className="text-slate-600">11:00 AM – 11:00 PM</p>
                </div>
              </div>
              <p className="pl-6 text-xs text-slate-500">Sunday: Closed</p>
            </div>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              Location &amp; Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-slate-600 transition-colors hover:text-teal-800"
                >
                  {CLINIC_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-slate-900 transition-colors hover:text-teal-800"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 transition-colors hover:underline"
                >
                  Message on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.fullName}</p>
          <p>PayPak Cardholders: Flat 25% Off In-Store (except deals)</p>
        </div>
      </div>
    </footer>
  );
}
