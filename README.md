# MEDICARE 3D — Private Medical Clinic Frontend Platform

A multi-page, trilingual (`UZ` / `RU` / `EN`) private healthcare frontend application featuring interactive Three.js 3D medical visualizations, 12 dedicated clinical departments, a 12-specialist directory, online appointment scheduling, a patient portal, and an admin dashboard prototype.

> **Demonstration Notice**: This is a frontend-only prototype with no backend server or database. All doctor profiles, clinic statistics, contact details, bookings, and admin controls operate on local demonstration data and browser `localStorage`.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Three.js** (procedural 3D anatomical heart & 3.0T MRI diagnostic scanner with Studio `RoomEnvironment` PBR materials)
- **Framer Motion**
- **React Hook Form** + **Zod**
- **i18next** + **react-i18next** (Uzbek default, Russian, English)
- **Zustand** (`localStorage` persistence)
- **Lucide React**

## Project Structure

```text
src/
  assets/images/        # Local visual assets
  components/
    3d/                 # HeartSceneCanvas, DiagnosticScanner3D
    common/             # Logo, LanguageSwitcher, DoctorCard, Breadcrumb, Search, Toasts
    layout/             # Header, Footer
    ui/                 # Accordion, EmptyState, Modal
  data/                 # Mock doctors, 12 departments, services, equipment, editorial
  hooks/                # useReducedMotion, useDocumentTitle
  i18n/                 # uz.ts, ru.ts, en.ts dictionaries
  layouts/              # MainLayout
  pages/                # Home, About, Doctors, Departments, Services, Appointments, PatientPortal, Contact, Admin, NotFound
  routes/               # AppRoutes
  store/                # Zustand store with localStorage persistence
  types/                # Strict TypeScript interfaces
  utils/                # Formatting & class helpers
```

## Installation & Running

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Type Checking & Production Build

```bash
npm run lint
npm run build
```
