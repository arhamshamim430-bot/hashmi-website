# Hashmi Dental Clinic — Nazimabad Chapter Website

Clean, patient-informative multi-page website built with Next.js (App Router), Tailwind CSS, Framer Motion, and CoreDesk/OrbitixFlow CRM form integration.

## Pages
- `/` — Overview, clinic timings, PayPak 25% offer, highlights, treatments preview, doctors preview, Google reviews (4.9/5), and patient FAQs
- `/treatments` — Interactive category filter & patient-friendly guide for all 8 treatments (when needed, what to expect, visit duration, recommended doctor)
- `/doctors` — Detailed profiles for Dr. Hamza, Dr. Uzair, and Dr. Hiraz (Female Dentist) + clinic hygiene & pricing standards
- `/book` — CoreDesk CRM-ready Appointment Request & Patient Intake form + clinic location, timings, and WhatsApp/Call links

## Running Locally
```bash
npm run dev
```
Runs on [http://localhost:3001](http://localhost:3001) so it doesn't collide with `orbitixflow-website` (`:3000`) or `coredesk` (`:5173`).

## Connecting to CoreDesk / OrbitixFlow CRM
Copy `.env.example` to `.env.local` and configure:
```env
CRM_API_URL=http://localhost:5000
CRM_TENANT_SLUG=hashmi-dental-nazimabad
CRM_FORM_SLUG=dental-medical-history
```
Or set `APPOINTMENT_WEBHOOK_URL` to any direct CRM webhook URL.

Submitted fields in `POST /api/appointment` map directly to CoreDesk's `publicPortalRouter.post('/form/:tenantSlug/:formSlug')`:
- `fullName`, `phone`, `email`
- `patientType`, `service` / `procedure_name`, `preferredDoctor`
- `preferredDate`, `preferredTime`, `slot`
- `chief_complaint` (maps to `dentalNeeds`), `allergies`, `medical_conditions`, `medications` (auto-sync to CoreDesk `MedicalAlertsData`)
- `paypakOffer`, `notes`
