'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Stethoscope } from 'lucide-react';
import { DENTAL_SERVICES } from '@/data/clinicData';

export function InteractiveTreatmentShowcase() {
  const featured = DENTAL_SERVICES.slice(0, 6);
  const [activeId, setActiveId] = useState(featured[0].id);
  const activeService = featured.find((s) => s.id === activeId) || featured[0];

  return (
    <div className="grid overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md shadow-slate-900/[0.04] lg:grid-cols-12">
      {/* Left High-Contrast Selector List */}
      <div className="divide-y divide-slate-200/80 border-b border-slate-200 bg-slate-50/80 lg:col-span-5 lg:border-r lg:border-b-0">
        {featured.map((item, index) => {
          const isActive = item.id === activeService.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`group relative flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors ${
                isActive ? 'bg-slate-900 text-white' : 'hover:bg-white'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 bottom-0 left-0 w-1 bg-teal-400" />
              )}
              <div className="flex items-baseline gap-3.5">
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive ? 'text-teal-300' : 'text-slate-400'
                  }`}
                >
                  0{index + 1}
                </span>
                <div>
                  <p
                    className={`text-sm font-semibold sm:text-[15px] ${
                      isActive ? 'text-white' : 'text-slate-800 group-hover:text-slate-950'
                    }`}
                  >
                    {item.name}
                  </p>
                  <p className={`mt-0.5 text-xs ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.category}
                  </p>
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isActive
                    ? 'translate-x-0.5 text-teal-300'
                    : 'text-slate-400 opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Animated Detail Pane */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                {activeService.shortTag}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Clock className="h-3.5 w-3.5 text-teal-700" />
                Typical visit: {activeService.duration}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">
                {activeService.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeService.summary}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Common Reasons to Visit
                </p>
                <ul className="mt-3 space-y-2">
                  {activeService.whenNeeded.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-5">
                <p className="text-xs font-bold tracking-wider text-teal-800 uppercase">
                  What to Expect
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {activeService.whatToExpect}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
            <Stethoscope className="h-4 w-4 text-teal-700" />
            Recommended:{' '}
            <strong className="text-slate-950">{activeService.recommendedDoctor}</strong>
          </span>
          <Link
            href={`/book?service=${encodeURIComponent(activeService.name)}`}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 sm:text-sm"
          >
            Book This Treatment
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
