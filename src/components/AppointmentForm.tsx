'use client';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Loader2,
  MessageCircle,
  ShieldPlus,
} from 'lucide-react';
import {
  APPOINTMENT_TIME_SLOTS,
  CLINIC_INFO,
  DENTAL_SERVICES,
  DOCTORS_TEAM,
} from '@/data/clinicData';

const MEDICAL_CONDITION_OPTIONS = [
  'Diabetes',
  'Hypertension (High BP)',
  'Blood Thinners',
  'Heart Condition',
  'Pregnancy',
  'None',
];

function getNextOpenDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

const INPUT_CLASS =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-stone-400 transition-colors focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none';

export function AppointmentForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialDoctor = searchParams.get('doctor') || 'Any Available Dentist';

  const serviceOptions = useMemo(() => DENTAL_SERVICES.map((s) => s.name), []);
  const doctorOptions = useMemo(
    () => [
      'Any Available Dentist',
      ...DOCTORS_TEAM.map((d) => (d.isFemaleDentist ? `${d.name} (Female Dentist)` : d.name)),
    ],
    [],
  );

  const resolvedInitialDoctor =
    doctorOptions.find((d) => d.toLowerCase().startsWith(initialDoctor.toLowerCase())) ||
    'Any Available Dentist';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [patientType, setPatientType] = useState<'New Patient' | 'Returning Patient'>('New Patient');
  const [service, setService] = useState(
    serviceOptions.includes(initialService) ? initialService : serviceOptions[0],
  );
  const [preferredDoctor, setPreferredDoctor] = useState(resolvedInitialDoctor);
  const [preferredDate, setPreferredDate] = useState(() => getNextOpenDateIso());
  const [preferredTime, setPreferredTime] = useState('06:30 PM');
  const [chiefComplaint, setChiefComplaint] = useState('');

  // Optional medical intake fields mapped for clinic CRM onboarding
  const [showMedicalCheck, setShowMedicalCheck] = useState(false);
  const [allergies, setAllergies] = useState('');
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [medications, setMedications] = useState('');
  const [paypakOffer, setPaypakOffer] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    fullName: string;
    service: string;
    preferredDoctor: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  const isSundaySelected = useMemo(() => {
    if (!preferredDate) return false;
    const day = new Date(`${preferredDate}T12:00:00`).getDay();
    return day === 0;
  }, [preferredDate]);

  function toggleCondition(cond: string) {
    if (cond === 'None') {
      setSelectedConditions((prev) => (prev.includes('None') ? [] : ['None']));
      return;
    }
    setSelectedConditions((prev) => {
      const cleaned = prev.filter((item) => item !== 'None');
      return cleaned.includes(cond)
        ? cleaned.filter((item) => item !== cond)
        : [...cleaned, cond];
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg('Please enter your full name and phone or WhatsApp number.');
      return;
    }
    if (isSundaySelected) {
      setErrorMsg('The clinic is closed on Sundays. Please choose Monday through Saturday.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          patientType,
          service,
          preferredDoctor,
          preferredDate,
          preferredTime,
          chief_complaint: chiefComplaint.trim(),
          allergies: allergies.trim(),
          medical_conditions: selectedConditions.join(', '),
          medications: medications.trim(),
          paypakOffer,
          companyWebsite,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit request. Please call us directly.');
        return;
      }

      setSubmittedRef({
        referenceId: data.referenceId || 'HDC-REQ',
        fullName: fullName.trim(),
        service,
        preferredDoctor,
        preferredDate,
        preferredTime,
      });
    } catch {
      setErrorMsg('Network issue while sending request. You may also message us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    const whatsappSummary = encodeURIComponent(
      `Assalam-o-Alaikum Hashmi Dental Clinic,\nI submitted an appointment request (${submittedRef.referenceId}):\n- Patient: ${submittedRef.fullName}\n- Service: ${submittedRef.service}\n- Preferred Doctor: ${submittedRef.preferredDoctor}\n- Date & Time: ${submittedRef.preferredDate} at ${submittedRef.preferredTime}${paypakOffer ? '\n- PayPak 25% Offer: Yes' : ''}`,
    );

    return (
      <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-xs sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-950">
          Your visit request is received.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, <strong className="text-slate-900">{submittedRef.fullName}</strong>. Our
          Nazimabad reception desk will confirm your appointment on{' '}
          <strong className="text-slate-900">{phone}</strong> shortly.
        </p>

        <div className="mt-6 space-y-2.5 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-5 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-stone-500">Reference</span>
            <span className="font-mono font-semibold text-teal-800">
              {submittedRef.referenceId}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-stone-500">Treatment</span>
            <span className="font-semibold text-slate-900">{submittedRef.service}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-stone-500">Preferred Doctor</span>
            <span className="font-semibold text-slate-900">{submittedRef.preferredDoctor}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-stone-500">Preferred Slot</span>
            <span className="font-semibold text-slate-900">
              {submittedRef.preferredDate} · {submittedRef.preferredTime}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`${CLINIC_INFO.whatsappHref}?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setChiefComplaint('');
            }}
            className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-stone-50"
          >
            Book Another Visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-9"
      noValidate
    >
      <div className="border-b border-stone-100 pb-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-teal-800 uppercase">
          Patient Appointment Request
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950">
          Reserve your time with our team
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Share your preferred treatment, doctor, and slot. Takes less than a minute.
        </p>
      </div>

      {/* Anti-bot honeypot */}
      <input
        type="text"
        name="companyWebsite"
        value={companyWebsite}
        onChange={(e) => setCompanyWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {errorMsg && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div>
          <label className="block text-xs font-semibold tracking-wider text-stone-500 uppercase">
            Visit Type
          </label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(['New Patient', 'Returning Patient'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPatientType(type)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  patientType === type
                    ? 'border-teal-800 bg-teal-50/70 text-teal-900'
                    : 'border-stone-200 bg-white text-slate-600 hover:bg-stone-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-slate-800">
              Patient Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-800">
              Phone / WhatsApp <span className="text-rose-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX XXXXXXX"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
            Email Address{' '}
            <span className="text-xs font-normal text-stone-500">(Optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="service" className="block text-sm font-semibold text-slate-800">
              Treatment Needed
            </label>
            <select
              id="service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={INPUT_CLASS}
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="preferredDoctor" className="block text-sm font-semibold text-slate-800">
              Preferred Dentist
            </label>
            <select
              id="preferredDoctor"
              name="preferredDoctor"
              value={preferredDoctor}
              onChange={(e) => setPreferredDoctor(e.target.value)}
              className={INPUT_CLASS}
            >
              {doctorOptions.map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="preferredDate" className="block text-sm font-semibold text-slate-800">
              Preferred Date{' '}
              <span className="text-xs font-normal text-stone-500">(Mon–Sat)</span>
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className={INPUT_CLASS}
            />
            {isSundaySelected && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                Clinic is closed on Sundays. Please select Monday to Saturday.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="preferredTime" className="block text-sm font-semibold text-slate-800">
              Preferred Time{' '}
              <span className="text-xs font-normal text-stone-500">(11 AM – 11 PM)</span>
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className={INPUT_CLASS}
            >
              {APPOINTMENT_TIME_SLOTS.map((group) => (
                <optgroup key={group.group} label={group.group}>
                  {group.slots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="chief_complaint" className="block text-sm font-semibold text-slate-800">
            Symptoms or Notes{' '}
            <span className="text-xs font-normal text-stone-500">(Optional)</span>
          </label>
          <textarea
            id="chief_complaint"
            name="chief_complaint"
            rows={3}
            value={chiefComplaint}
            onChange={(e) => setChiefComplaint(e.target.value)}
            placeholder="Any tooth sensitivity, pain, first-time nervousness, or preference for female dentist..."
            className={INPUT_CLASS}
          />
        </div>

        {/* Expandable Medical Quick Check */}
        <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6]">
          <button
            type="button"
            onClick={() => setShowMedicalCheck((prev) => !prev)}
            aria-expanded={showMedicalCheck}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
          >
            <div className="flex items-center gap-2.5">
              <ShieldPlus className="h-4 w-4 text-teal-800" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Pre-Visit Medical Quick Check (Optional)
                </p>
                <p className="text-xs text-stone-500">
                  Share allergies or medical conditions to save time at check-in
                </p>
              </div>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-stone-500 transition-transform ${
                showMedicalCheck ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showMedicalCheck && (
            <div className="space-y-4 border-t border-stone-200 px-4 py-4">
              <div>
                <label htmlFor="allergies" className="block text-xs font-semibold text-slate-700">
                  Known Allergies (e.g. Penicillin, Latex, None)
                </label>
                <input
                  id="allergies"
                  name="allergies"
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  placeholder="Leave blank or write None"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700">Existing Medical Conditions</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MEDICAL_CONDITION_OPTIONS.map((cond) => {
                    const checked = selectedConditions.includes(cond);
                    return (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => toggleCondition(cond)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-teal-800 bg-teal-50 text-teal-900'
                            : 'border-stone-200 bg-white text-slate-600 hover:bg-stone-50'
                        }`}
                      >
                        {cond}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="medications" className="block text-xs font-semibold text-slate-700">
                  Current Medications (if any)
                </label>
                <input
                  id="medications"
                  name="medications"
                  type="text"
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  placeholder="Optional"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          )}
        </div>

        {/* PayPak Offer Checkbox */}
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-stone-200 bg-[#F3F2EE] p-4">
          <input
            type="checkbox"
            checked={paypakOffer}
            onChange={(e) => setPaypakOffer(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-stone-400 text-teal-800 focus:ring-teal-700"
          />
          <div className="text-xs leading-relaxed text-slate-700">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
              <CreditCard className="h-3.5 w-3.5 text-teal-800" />
              Applying PayPak Card Flat 25% Off Privilege
            </span>
            <p className="mt-0.5 text-stone-600">
              Valid on entire bill (except deals) when paying in-store with a PayPak card.
            </p>
          </div>
        </label>

        <button
          type="submit"
          disabled={submitting || isSundaySelected}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Request...
            </>
          ) : (
            <>
              Request Appointment
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
