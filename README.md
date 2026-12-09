# NDT-Track | Service & Inspection Management

**NDT-Track** is a service and inspection management prototype designed for NDT (Non-Destructive Testing) and inspection service companies.

The platform demonstrates how service operations, customer complaints, task allocation, field inspections and reporting can be managed through a centralized application.

**Live Demo:** https://ndt-service-orbit.lovable.app

## Key Modules

- **Admin Dashboard:** Overview of service tasks, complaints, pending activities and operational performance.
- **Complaint Management:** Record customer complaints, track status and manage service requests.
- **Task Allocation:** Assign service and inspection tasks to field engineers.
- **Field Engineer Portal:** View assigned tasks, update inspection stages and submit findings.
- **Inspection Management:** Record inspection details, equipment information, observations and inspection results.
- **Customer Portal:** Demonstrate customer-side complaint booking and service tracking.
- **Reports & Analytics:** Visualize task status, SLA performance and engineer productivity.
- **Master Management:** Manage customers, engineers, equipment, NDT techniques and service categories.

## User Roles

1. **Admin / Manager** – Manage customers, complaints, tasks, engineers and reports.
2. **Field Engineer** – Access assigned jobs and update inspection activities.
3. **Customer** – Raise service requests and track their status.

## Application Screenshots

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Task Queue
![Task Queue](screenshots/task-queue.png)

### Field Engineer Portal
![Engineer Portal](screenshots/engineer-portal.png)

### Customer Portal
![Customer Portal](screenshots/customer-portal.png)

### Reports & Analytics
![Reports](screenshots/reports.png)

## Technology Stack

- **Frontend:** React 19, TypeScript
- **Framework:** TanStack Start
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4
- **UI Components:** Radix UI, shadcn-style components
- **Charts:** Recharts
- **Forms & Validation:** React Hook Form, Zod
- **Data Fetching:** TanStack Query
- **Backend / Database Dependencies:** Supabase, Drizzle ORM

## Project Objective

To demonstrate a centralized workflow for managing NDT service operations, improving task visibility, coordinating field engineers and tracking inspection activities.

## Prototype Note

This project is an interactive prototype built using Lovable. It demonstrates application workflows and user interfaces. Backend integrations, authentication, database persistence and other production features should be considered subject to implementation and verification.

## Run Locally

```bash
git clone https://github.com/samidhajha/NDT-Track-Service-Management.git
cd NDT-Track-Service-Management
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Developed With

Built using Lovable and customized as a service and inspection management prototype.
