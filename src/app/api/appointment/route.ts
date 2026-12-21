import { NextResponse } from 'next/server';

const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function resolveCrmWebhookUrl(): string {
  const direct = process.env.APPOINTMENT_WEBHOOK_URL?.trim();
  if (direct) return direct;

  const crmApiUrl = (process.env.CRM_API_URL?.trim() || 'https://app.orbitixflow.com').replace(
    /\/+$/,
    '',
  );
  const tenantSlug = process.env.CRM_TENANT_SLUG?.trim() || 'hashmi-dental-nazimabad';
  const formSlug = process.env.CRM_FORM_SLUG?.trim() || 'dental-medical-history';
  return `${crmApiUrl}/api/public/form/${encodeURIComponent(tenantSlug)}/${encodeURIComponent(formSlug)}`;
}

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload is too large.' }, { status: 413 });
    }

    const body = JSON.parse(raw) as Record<string, unknown>;

    // Silently ignore honeypot bot submissions
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId: 'HDC-OK' });
    }

    const fullName = clean(body.fullName, 100);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 160).toLowerCase();
    const patientType = clean(body.patientType, 40) || 'New Patient';
    const service = clean(body.service, 120) || 'Dental Checkups & Consultations';
    const preferredDoctor = clean(body.preferredDoctor, 100) || 'Any Available Dentist';
    const preferredDate = clean(body.preferredDate, 20);
    const preferredTime = clean(body.preferredTime, 30);
    const chiefComplaint = clean(body.chief_complaint, 1000);
    const allergies = clean(body.allergies, 300);
    const medicalConditions = clean(body.medical_conditions, 400);
    const medications = clean(body.medications, 400);
    const paypakOffer = Boolean(body.paypakOffer);

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: 'Please provide your full name and phone/WhatsApp number.' },
        { status: 400 },
      );
    }

    if (email && !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address or leave it blank.' },
        { status: 400 },
      );
    }

    if (preferredDate) {
      const parsedDate = new Date(`${preferredDate}T12:00:00`);
      if (!Number.isNaN(parsedDate.getTime()) && parsedDate.getDay() === 0) {
        return NextResponse.json(
          { error: 'Clinic is closed on Sundays. Please pick Monday through Saturday.' },
          { status: 400 },
        );
      }
    }

    const referenceId = `HDC-${Date.now().toString().slice(-6)}`;
    const slotLabel = [preferredDate, preferredTime].filter(Boolean).join(' @ ');

    // CoreDesk-compatible payload: maps directly to /api/public/form/:tenantSlug/:formSlug
    const crmPayload = {
      source: 'hashmi-dental-clinic-website',
      referenceId,
      receivedAt: new Date().toISOString(),
      fullName,
      phone,
      email: email || undefined,
      patientType,
      procedure_name: service,
      service,
      preferredDoctor,
      preferredDate,
      preferredTime,
      slot: slotLabel,
      chief_complaint: chiefComplaint || service,
      allergies,
      medical_conditions: medicalConditions,
      medications,
      paypakOffer,
      notes: [
        `Visit Type: ${patientType}`,
        `Requested Doctor: ${preferredDoctor}`,
        slotLabel ? `Preferred Slot: ${slotLabel}` : '',
        paypakOffer ? 'PayPak 25% Card Discount Requested' : '',
        chiefComplaint ? `Patient Notes: ${chiefComplaint}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
    };

    const webhookUrl = resolveCrmWebhookUrl();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(4000),
        body: JSON.stringify(crmPayload),
      }).catch((err: unknown) => {
        console.warn('[api/appointment] CRM webhook unreachable:', err instanceof Error ? err.message : err);
      });
    }

    return NextResponse.json({
      ok: true,
      referenceId,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid appointment request.' }, { status: 400 });
  }
}
