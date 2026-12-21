'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Stethoscope } from 'lucide-react';
import { DENTAL_SERVICES, type DentalService } from '@/data/clinicData';
import { SubtleCard } from '@/components/MotionPrimitives';

const CATEGORIES: Array<'All' | DentalService['category']> = [
  'All',
  'Preventive & Family',
  'Restorative & Painless RCT',
  'Cosmetic & Crowns',
];

export function TreatmentsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | DentalService['category']>(
    'All',
  );

  const filtered =
    selectedCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div>
      {/* Animated Category Tabs */}
      <div className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? 'text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="treatment-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-slate-900"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* High-Contrast Light Treatment Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((service) => (
          <SubtleCard
            key={service.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                  {service.shortTag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-teal-700" />
                  {service.duration}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-950">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>

              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4">
                <p className="text-[11px] font-bold tracking-wider text-slate-900 uppercase">
                  When patients usually need this
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {service.whenNeeded.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-teal-200/80 bg-teal-50/50 p-4">
                <p className="text-[11px] font-bold tracking-wider text-teal-800 uppercase">
                  During your visit
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  {service.whatToExpect}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Stethoscope className="h-3.5 w-3.5 text-teal-700" />
                {service.recommendedDoctor}
              </span>
              <Link
                href={`/book?service=${encodeURIComponent(service.name)}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
              >
                Book Treatment
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SubtleCard>
        ))}
      </div>
    </div>
  );
}
