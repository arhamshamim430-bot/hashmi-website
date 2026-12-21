'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface SymptomItem {
  id: string;
  label: string;
  zone: 'molar' | 'front' | 'gums' | 'full';
  severity: string;
  headline: string;
  whatItMeans: string;
  recommendedTreatment: string;
  comfortNote: string;
  duration: string;
  recommendedDoctor: string;
}

const SYMPTOMS: SymptomItem[] = [
  {
    id: 'toothache',
    label: 'Throbbing Toothache / Night Pain',
    zone: 'molar',
    severity: 'Needs Timely Care',
    headline: 'Deep decay or nerve inflammation inside the tooth',
    whatItMeans:
      'Pain that wakes you up at night or lingers after hot/cold drinks often means the tooth nerve is irritated — and can usually be saved without extraction.',
    recommendedTreatment: 'Painless Root Canal Treatment (RCT)',
    comfortNote: 'Performed under complete local numbing with calm, step-by-step guidance.',
    duration: '45 – 60 mins',
    recommendedDoctor: 'Dr. Uzair',
  },
  {
    id: 'cavity',
    label: 'Dark Spot, Hole, or Sweet Sensitivity',
    zone: 'molar',
    severity: 'Early Intervention',
    headline: 'Surface or moderate cavity (best treated early)',
    whatItMeans:
      'Food getting trapped in a tooth or sharp zings from sweets usually point to an early cavity. Treating it now avoids root canal work later.',
    recommendedTreatment: 'Dental Fillings',
    comfortNote: 'Natural tooth-colored restoration shaped smoothly to match your bite.',
    duration: '30 – 45 mins',
    recommendedDoctor: 'Dr. Hamza',
  },
  {
    id: 'gums',
    label: 'Bleeding Gums or Tartar Buildup',
    zone: 'gums',
    severity: 'Preventive Care',
    headline: 'Plaque & hardened tartar irritating the gumline',
    whatItMeans:
      'Gums that bleed while brushing or persistent bad breath are early signs of gum inflammation that gentle ultrasonic cleaning resolves cleanly.',
    recommendedTreatment: 'Scaling & Polishing',
    comfortNote: 'Gentle ultrasonic scaling + smooth stain polish for fresher, healthier gums.',
    duration: '30 – 40 mins',
    recommendedDoctor: 'Dr. Hiraz',
  },
  {
    id: 'nervous',
    label: 'First Visit / Nervous About Pain',
    zone: 'full',
    severity: 'Zero-Rush Consultation',
    headline: 'Gentle examination with zero pressure to start right away',
    whatItMeans:
      'If you have avoided dentists due to past painful experiences or fear, start with a calm talk and visual checkup before any procedure is planned.',
    recommendedTreatment: 'Dental Checkups & Consultations',
    comfortNote: 'Unrushed listening, clear explanation of options, and fair upfront pricing.',
    duration: '20 – 30 mins',
    recommendedDoctor: 'Dr. Hamza',
  },
  {
    id: 'female',
    label: 'Prefer a Female Dentist / Family Visit',
    zone: 'full',
    severity: 'Family & Lady Care',
    headline: 'Dedicated female dentist care in a comfortable setting',
    whatItMeans:
      'Female patients, mothers, and children often feel most comfortable consulting a kind, soft-spoken lady doctor.',
    recommendedTreatment: 'Family Dental Care',
    comfortNote: 'Soft-spoken, respectful care tailored for female patients and families.',
    duration: '25 – 40 mins',
    recommendedDoctor: 'Dr. Hiraz',
  },
  {
    id: 'whitening',
    label: 'Yellowing or Coffee / Tea Stains',
    zone: 'front',
    severity: 'Smile Brightening',
    headline: 'Surface discoloration or deep enamel staining',
    whatItMeans:
      'Safe dentist-supervised whitening lifts stubborn discoloration evenly without damaging your enamel or triggering severe sensitivity.',
    recommendedTreatment: 'Teeth Whitening',
    comfortNote: 'Protective gum barrier + controlled brightening gel in one clinic visit.',
    duration: '45 – 60 mins',
    recommendedDoctor: 'Dr. Hiraz',
  },
];

export function InteractiveDentalSymptomChecker() {
  const [selectedId, setSelectedId] = useState<string>(SYMPTOMS[0].id);
  const active = SYMPTOMS.find((s) => s.id === selectedId) || SYMPTOMS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left Interactive Symptom Selector */}
      <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-md shadow-slate-900/[0.04] sm:p-6 lg:col-span-5">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-teal-800 uppercase">
            Select What You Experience
          </p>
          <div className="mt-4 space-y-2">
            {SYMPTOMS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`relative flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'border border-slate-200/80 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="symptom-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-slate-900 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  <ArrowRight
                    className={`relative z-10 h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-teal-300' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Minimalist Dental Arch Visual Indicator */}
        <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5">
          <div className="text-xs">
            <p className="font-bold text-slate-900">Focus Area</p>
            <p className="text-slate-600">
              {active.zone === 'molar' && 'Back Molars / Root Canal & Fillings'}
              {active.zone === 'front' && 'Smile Zone / Front Teeth'}
              {active.zone === 'gums' && 'Gumline & Enamel Health'}
              {active.zone === 'full' && 'Complete Oral Checkup'}
            </p>
          </div>
          <svg viewBox="0 0 120 56" className="h-11 w-24 shrink-0" aria-hidden="true">
            {[
              { cx: 18, cy: 40, z: 'molar' },
              { cx: 26, cy: 26, z: 'molar' },
              { cx: 38, cy: 16, z: 'front' },
              { cx: 52, cy: 11, z: 'front' },
              { cx: 68, cy: 11, z: 'front' },
              { cx: 82, cy: 16, z: 'front' },
              { cx: 94, cy: 26, z: 'molar' },
              { cx: 102, cy: 40, z: 'molar' },
            ].map((tooth, i) => {
              const lit =
                active.zone === 'full' ||
                active.zone === 'gums' ||
                active.zone === tooth.z;
              return (
                <rect
                  key={i}
                  x={tooth.cx - 5}
                  y={tooth.cy - 6}
                  width={10}
                  height={12}
                  rx={4}
                  fill={lit ? '#0f766e' : '#cbd5e1'}
                  stroke={active.zone === 'gums' ? '#0d9488' : 'none'}
                  strokeWidth={active.zone === 'gums' ? 1.5 : 0}
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Right High-Contrast White Guidance Card */}
      <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-md shadow-slate-900/[0.04] sm:p-9 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                <Sparkles className="h-3.5 w-3.5" />
                {active.severity}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Clock className="h-3.5 w-3.5 text-teal-700" />
                Visit time: {active.duration}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {active.whatItMeans}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Recommended Care
                </p>
                <p className="mt-1.5 text-base font-bold text-slate-950">
                  {active.recommendedTreatment}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600">
                  <Stethoscope className="h-3.5 w-3.5 text-teal-700" />
                  Best fit: <strong className="text-slate-900">{active.recommendedDoctor}</strong>
                </p>
              </div>

              <div className="rounded-2xl border border-teal-200/80 bg-teal-50/60 p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-teal-800 uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Comfort Guarantee
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  {active.comfortNote}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <CheckCircle2 className="h-4 w-4 text-teal-700" />
            <span>Eligible for Flat 25% Off with PayPak Card (In-Store)</span>
          </div>
          <Link
            href={`/book?service=${encodeURIComponent(active.recommendedTreatment)}&doctor=${encodeURIComponent(active.recommendedDoctor)}`}
            className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
          >
            Book with {active.recommendedDoctor}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
