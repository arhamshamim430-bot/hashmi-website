import React from 'react';
import Image from 'next/image';

export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 shrink-0">
        <Image
          src="/images/logo.png"
          alt="Hashmi Dental Clinic Logo"
          fill
          priority
          sizes="40px"
          className="object-contain"
        />
      </div>
      <div className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-slate-950">
          Hashmi Dental Clinic
        </span>
        <span className="block text-[11px] font-semibold tracking-[0.12em] text-teal-800 uppercase">
          Nazimabad · Karachi
        </span>
      </div>
    </div>
  );
}
