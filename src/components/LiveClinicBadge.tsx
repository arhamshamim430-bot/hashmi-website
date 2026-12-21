'use client';

import React, { useEffect, useState } from 'react';

interface ClinicStatus {
  isOpen: boolean;
  label: string;
}

function computeKarachiStatus(): ClinicStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());

    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || '0') % 24;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || '0');
    const mins = hour * 60 + minute;

    if (weekday === 'Sun') {
      return { isOpen: false, label: 'Closed Today (Sunday) · Opens Mon 11:00 AM' };
    }
    if (mins >= 11 * 60 && mins < 23 * 60) {
      return { isOpen: true, label: 'Open Now in Nazimabad · Until 11:00 PM' };
    }
    if (mins < 11 * 60) {
      return { isOpen: false, label: 'Opens Today at 11:00 AM – 11:00 PM' };
    }
    return { isOpen: false, label: 'Closed for Today · Opens 11:00 AM' };
  } catch {
    return { isOpen: true, label: 'Mon–Sat · 11:00 AM – 11:00 PM' };
  }
}

export function LiveClinicBadge() {
  const [status, setStatus] = useState<ClinicStatus>({
    isOpen: true,
    label: 'Mon–Sat · 11:00 AM – 11:00 PM',
  });

  useEffect(() => {
    const update = () => setStatus(computeKarachiStatus());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs">
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
          }`}
        />
      </span>
      <span>{status.label}</span>
    </span>
  );
}
