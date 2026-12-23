# Clinic Management System (Frontend)

A modern, role-based web application for managing daily clinic operations, built with **React 19**, **Vite**, **Material UI (MUI)**, and **TanStack Query**.

## Features

### Authentication
- Role-based login portal supporting **Admin**, **Doctor**, and **Receptionist** accounts.

### Admin Portal
- **Dashboard:** Overview of clinic operations.
- **Doctors Management:** Create, view, and manage doctor profiles.
- **Receptionists Management:** Create, view, and manage receptionist accounts.
- **Specialities Management:** Manage medical specialities offered by the clinic.

### Doctor Portal
- **Appointments Queue:** View and manage scheduled appointments.
- **Appointment Details & Consultations:**
  - Review patient summary and medical history.
  - Record medical notes and clinical details.
  - Manage prescriptions and add medications.
  - Complete patient visits.

### Receptionist Portal
- **Appointment Scheduling & Tracking:** Filter appointments, navigate by date, and view summary strips and appointment details.
- **Billing & Payments:** Process payments and generate invoice receipts.

## Tech Stack

- **Framework:** React 19 + Vite
- **UI Library:** Material UI (`@mui/material`, `@mui/icons-material`, `@mui/x-data-grid`) & Emotion
- **Data Fetching & State:** TanStack React Query (`@tanstack/react-query`) & Axios
- **Tables:** TanStack Table (`@tanstack/react-table`)
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers`)
- **Routing:** React Router
- **Linting:** Oxlint

## Getting Started

```bash
cd clinic-frontend
npm install
npm run dev
```

### Available Scripts
- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run Oxlint
