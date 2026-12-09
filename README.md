# Ndt Service Orbit

Build a comprehensive, enterprise-grade After-Sales Service, NDT Inspection & AMC Management Application branded as "NDT-Track" (powered by Satyakiran NDT & Inspection Services).

The application requires 3 distinct User Logins/Roles with strict Role-Based Access Control (RBAC):

1. Admin / Manager Portal (Full system control, dispatch, tracking, financial & SLA tracking)

2. Field Engineer Portal (Job execution, equipment checkout, geo check-in/out, remarks, report generation)

3. Customer Portal (Simple request desk, complaint logging, viewing simple request statuses, and downloading certified PDF reports — NO live tracking or route maps)

---

### 1. BRANDING & HEADER SPECIFICATIONS

- Top Navigation Bar Title: "NDT-Track | Satyakiran Service & Inspection Management"

- Include a quick Role Switcher in the top header (Admin, Field Engineer, Customer) to seamlessly demonstrate all three portals in the prototype.

---

### 2. CORE MODULES & WORKFLOW SPECIFICATIONS

#### Module A: Authentication & Multi-Role Switching

- Implement multi-tenant authentication supporting Admin, Engineer, and Customer roles.

- Restrict views dynamically based on active role credentials.

#### Module B: Home Dashboard (KPIs & Analytical Reports)

Create an executive analytics dashboard for Admin/Manager view displaying:

- Top Summary KPI Cards:

  * Open Tasks

  * Submitted Tasks

  * Closed Tasks

  * Unassigned Tasks

  * Pending Tasks

  * Total Lifetime Tasks

- Date-Filtered Performance Reports:

  * WTD (Week to Date)

  * MTD (Month to Date)

  * YTD (Year to Date)

- Visual Charts (Recharts/Chart.js): Task status breakdown pie charts, SLA compliance gauges, and engineer effort distribution.

#### Module C: Master Setup & Admin Management

Build data management grids (Tables with Add/Edit/Delete/Filter/Export) for:

1. User Master: Manage engineers, admins, customer managers (Name, Email, Phone, Role, Specialization, Certifications).

2. Role Master: Role definitions and permission matrices.

3. Customer Master: Company details, industry segment, billing address, primary contact info, and site locations.

4. AMC Master: Annual Maintenance Contracts linked to customers and specific NDT machines (Contract Start/End dates, Coverage Type, Frequency of Visits, AMC Status).

5. SLA Contract Master: Response time SLAs, Resolution time SLAs, and violation penalties per customer tier.

6. Other Parameter Setup: Task categories, NDT testing techniques (UT, RT, MPI, LPT, ECT, IRT), equipment types, defect severity levels.

#### Module D: Complaint & Ticket Lifecycle

1. Book Complaint (Customer View):

   - Form for clients to raise an issue/complaint selecting: Customer Site, Target NDT Machine/SPM, Issue Description, Preferred Date, Urgency (Low, Medium, High, Line Down).

2. Assign Complaint (Admin View):

   - Dispatcher panel to select open complaints and assign them to engineers based on availability and skills, setting target response/resolution SLA.

3. Complaint Closure (Engineer / Admin View):

   - Verification of corrective action taken, root cause analysis, spare parts used, digital customer signature, and formal ticket closure.

#### Module E: Task Management & Distribution

1. Project Definition: Group related tasks under specific client projects or long-term inspection contracts.

2. Task Creation & Distribution: Admins create and push tasks to specific engineers with scheduled time windows.

3. Update Task Status: Engineers update statuses (Unassigned -> Scheduled -> In Transit -> In Progress -> Report Pending -> Closed).

4. Manager Feedback: Admins can leave review notes and sign off on submitted engineer reports prior to customer delivery.

#### Module F: Field Engineer Inspection & Audit Engine

Engineers handle two distinct task types: Inspection Tasks and Audit Tasks.

1. Equipment Checkout Selector (Mandatory for Inspection Tasks):

   - Before heading to site, engineers must select which portable Satyakiran NDT equipment/tools they are carrying (e.g., Flaw Detectors, Yokes, Probes, IR Cameras).

   - Display calibration validity warnings if a selected tool is past its calibration expiry date.

2. Geo-Tracking & Map Integration (Placeholder / Visual Map):

   - Interactive UI showing a map view (using Leaflet/Mapbox placeholder or Google Map mock) displaying current site location, check-in pin, and distance verification.

   - Geo Check-In & Check-Out buttons capturing timestamp and location coordinates.

3. Stage-Wise Remarks & Evidence Logger:

   - Form to input notes at stages: Pre-Test Setup, Active Inspection, Post-Test Summary.

   - Upload fields for photos of weld flaws, machine damage, or test readings.

4. Report Generation & Closure:

   - Select testing standards (ASME, ISO 9712, ASNT), record defect counts, mark Final Verdict (Pass/Fail/Conditional), capture client digital signature, and auto-generate PDF report link.

#### Module G: Attendance & Location Log

- Table displaying Engineer Check-In/Out logs with rich filter options (Filter by Date Range, Engineer Name, Site Name, Geofence Pass/Fail status).

- Total hours on-site calculation and daily distance traveled log.

#### Module H: Invoicing, Expense Approval & SLA Control

1. Expense Approval: Engineers submit travel, board, and tool expenses with receipt uploads. Admins approve/reject with reimbursement tracking.

2. Invoicing: Generate service invoices linked to closed tasks, billable hours, parts replaced, or AMC schedules.

3. SLA Violation Tracker: Alert panel highlighting tasks that breached response or resolution SLA thresholds.

#### Module I: Advanced Analytics & Reports Panel

Include dedicated reporting sub-pages:

1. Reports for Engineers: Personal performance history, completed jobs count, individual customer rating/feedback.

2. Task Reports:

   - Overdue Tasks Report

   - Effort Analysis (Planned vs. Actual hours spent on jobs)

   - Current Session / Active Live Jobs Report

   - User & Project Allocation Matrix

   - Activity Log & Audit Trail Report

---

### 3. UI / UX DESIGN REQUIREMENTS

- Styling: Modern, clean Tailwind CSS layout with dark sidebar navigation and light content area.

- Color Palette: Industrial Deep Navy Blue (`#0F172A`), Electric Blue highlights (`#2563EB`), Emerald Green for SLA/Pass badges (`#059669`), and Amber/Red for alerts and SLA breaches.

- Components: Lucid icons, shadcn UI components (Dialogs, Data Tables, Tabs, Selects, Cards, Badges, Date Range Pickers).

- Responsiveness: Responsive design — Mobile-optimized view for Engineer Field Interface; Desktop-rich grid view for Admin Control Center.

- Mock Data: Pre-populate the prototype with realistic sample data for Satyakiran NDT Services (Customers like Aerospace & Forging plants, NDT Machine models, field engineers, equipment serial numbers, active tasks, and AMC records).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ndt-service-orbit.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d8c55872-7a54-4865-b739-826690f11607).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
