import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpenCheck,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Download,
  FileCheck2,
  FilePlus2,
  Gauge,
  LaptopMinimalCheck,
  MapPin,
  Menu,
  PackageCheck,
  RadioTower,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  UserRound,
  UsersRound,
  Wrench,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NDT-Track | Satyakiran Service & Inspection Management" },
      { name: "description", content: "Enterprise after-sales service, NDT inspection, AMC, and SLA management for Satyakiran." },
      { property: "og:title", content: "NDT-Track | Satyakiran Service & Inspection Management" },
      { property: "og:description", content: "Enterprise after-sales service, NDT inspection, AMC, and SLA management for Satyakiran." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NdtTrack,
});

type Role = "Admin" | "Field Engineer" | "Customer";
type View = "Command Center" | "Task Queue" | "Inspections" | "SLA & Contracts" | "AMC Portfolio" | "Attendance" | "Reports" | "Customer Desk";

const navGroups: Array<{ label: string; items: Array<{ label: View; icon: typeof Activity }> }> = [
  {
    label: "Dispatch",
    items: [
      { label: "Command Center", icon: BarChart3 },
      { label: "Task Queue", icon: ClipboardCheck },
      { label: "Inspections", icon: ShieldCheck },
      { label: "SLA & Contracts", icon: Gauge },
      { label: "AMC Portfolio", icon: CalendarDays },
    ],
  },
  {
    label: "Field & Control",
    items: [
      { label: "Attendance", icon: MapPin },
      { label: "Reports", icon: FileCheck2 },
      { label: "Customer Desk", icon: Building2 },
    ],
  },
];

const jobs = [
  { id: "NDT-4821", asset: "Boiler drum · T-402", method: "UT", engineer: "R. Anand", sla: "42m", status: "BREACH", tone: "danger" },
  { id: "NDT-4820", asset: "Pressure vessel · V-118", method: "RT", engineer: "M. Kulkarni", sla: "3.5h", status: "IN PROGRESS", tone: "warning" },
  { id: "NDT-4818", asset: "Pipe rack · Line 7", method: "MT", engineer: "S. Hegde", sla: "11h", status: "ASSIGNED", tone: "success" },
  { id: "NDT-4815", asset: "Heat exchanger · E-9", method: "VT", engineer: "A. Rao", sla: "—", status: "PASS", tone: "success" },
];

const equipment = [
  { name: "Satyakiran FD-220 Flaw Detector", serial: "SK-FD-220-041", valid: "Valid to 18 Nov 2026", warning: false },
  { name: "AC Yoke Magnetic Unit", serial: "SK-MT-088", valid: "Valid to 03 Oct 2026", warning: false },
  { name: "Angle Probe 60° / 4 MHz", serial: "SK-PR-114", valid: "Calibration expired 04 Sep 2026", warning: true },
];

function NdtTrack() {
  const [role, setRole] = useState<Role>("Admin");
  const [view, setView] = useState<View>("Command Center");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const activeTitle = role === "Admin" ? view : role === "Field Engineer" ? "Engineer Workbench" : "Customer Request Desk";
  const dateLabel = "Mon, 14 Sep 2026 · Shift B · 14 active crews";

  const handleRoleChange = (nextRole: Role) => {
    setRole(nextRole);
    setView(nextRole === "Admin" ? "Command Center" : nextRole === "Field Engineer" ? "Inspections" : "Customer Desk");
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-canvas font-sans text-ink antialiased">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-electric-soft via-canvas to-background" />
      <div className="flex min-h-screen">
        <aside className={cn("fixed inset-y-0 left-0 z-30 w-60 shrink-0 -translate-x-full bg-navy transition-transform md:static md:translate-x-0", mobileNavOpen && "translate-x-0")}>
          <div className="flex h-full flex-col bg-navy">
            <div className="flex items-center gap-3 border-b border-primary-foreground/10 px-5 py-5">
              <div className="grid size-9 place-items-center rounded-md bg-electric font-mono text-xs font-bold text-primary-foreground">SN</div>
              <div className="leading-tight">
                <div className="text-sm font-bold text-primary-foreground">Satyakiran</div>
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary-foreground/45">NDT-Track</div>
              </div>
              <Button variant="ghost" size="icon" className="ml-auto text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground md:hidden" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation"><X /></Button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-5">
              {navGroups.map((group) => (
                <div key={group.label} className="mb-5">
                  <div className="px-3 font-mono text-[9px] uppercase tracking-[0.2em] text-primary-foreground/35">{group.label}</div>
                  <nav className="mt-2 space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = role === "Admin" && view === item.label;
                      return <Button key={item.label} variant="ghost" className={cn("w-full justify-start gap-3 px-3 py-2.5 text-left text-[13px] font-medium text-primary-foreground/55 hover:bg-primary-foreground/10 hover:text-primary-foreground", active && "bg-primary-foreground/10 text-primary-foreground ring-1 ring-primary-foreground/10")} onClick={() => { setView(item.label); setMobileNavOpen(false); }}><Icon className={cn("size-4", active && "text-electric")} />{item.label}{item.label === "Inspections" && <Badge className="ml-auto bg-emerald/20 px-1.5 py-0 text-[8px] text-emerald">LIVE</Badge>}</Button>;
                    })}
                  </nav>
                </div>
              ))}
            </div>
            <div className="px-4 pb-5">
              <div className="rounded-xl bg-primary-foreground/5 p-3 ring-1 ring-primary-foreground/10">
                <div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-wider text-primary-foreground/40">System uptime</span><span className="font-mono text-[11px] text-emerald">99.98%</span></div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-foreground/10"><div className="h-full w-[92%] rounded-full bg-electric" /></div>
                <div className="mt-2 flex items-center gap-2 text-[10px] text-primary-foreground/45"><RadioTower className="size-3 text-emerald" />All operational</div>
              </div>
            </div>
          </div>
        </aside>

        {mobileNavOpen && <Button variant="ghost" className="fixed inset-0 z-20 h-full w-full rounded-none bg-navy/20 backdrop-blur-sm md:hidden" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation overlay" />}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 border-b border-hair/70 bg-background/75 backdrop-blur-xl">
            <div className="flex min-h-16 items-center gap-3 px-4 py-3 md:px-6">
              <Button variant="ghost" size="icon" className="text-ink md:hidden" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Menu /></Button>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-bold tracking-tight text-ink md:text-[17px]">NDT-Track <span className="font-normal text-soft">| Satyakiran Service &amp; Inspection Management</span></h1>
                <p className="hidden font-mono text-[11px] text-soft sm:block">{activeTitle} · {dateLabel}</p>
              </div>
              <div className="ml-auto flex items-center gap-2 md:gap-3">
                <div className="hidden items-center gap-1 rounded-lg bg-navy p-1 sm:flex">
                  {(["Admin", "Field Engineer", "Customer"] as Role[]).map((item) => <Button key={item} variant="ghost" size="sm" className={cn("h-7 px-2.5 text-[11px] font-medium text-primary-foreground/60 hover:bg-primary-foreground/10 hover:text-primary-foreground", role === item && "bg-primary-foreground/10 text-primary-foreground")} onClick={() => handleRoleChange(item)}>{item === "Field Engineer" ? "Engineer" : item}</Button>)}
                </div>
                <div className="hidden items-center gap-2 rounded-lg border border-hair bg-background px-3 py-2 sm:flex"><span className="live-dot size-1.5 rounded-full bg-emerald" /><span className="font-mono text-[10px] text-soft">LIVE</span></div>
                <Button variant="ghost" size="icon" className="relative text-ink" aria-label="Notifications"><Bell /><span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-red ring-2 ring-background" /></Button>
                <div className="grid size-9 place-items-center rounded-full bg-navy font-mono text-xs font-semibold text-primary-foreground">{role === "Customer" ? "AP" : role === "Field Engineer" ? "RA" : "DK"}</div>
              </div>
            </div>
            <div className="flex gap-1 overflow-x-auto border-t border-hair/50 px-4 py-2 sm:hidden">
              {(["Admin", "Field Engineer", "Customer"] as Role[]).map((item) => <Button key={item} variant="ghost" size="sm" className={cn("shrink-0 text-[11px]", role === item && "bg-navy text-primary-foreground")} onClick={() => handleRoleChange(item)}>{item}</Button>)}
            </div>
          </header>

          <main className="space-y-5 p-4 md:p-6">
            {role === "Admin" && <AdminView view={view} onNewDispatch={() => setView("Task Queue")} />}
            {role === "Field Engineer" && <EngineerView />}
            {role === "Customer" && <CustomerView requestSent={requestSent} onRequestSent={() => setRequestSent(true)} />}
          </main>
        </div>
      </div>
    </div>
  );
}

function AdminView({ view, onNewDispatch }: { view: View; onNewDispatch: () => void }) {
  if (view === "Customer Desk") return <CustomerView requestSent={false} onRequestSent={() => undefined} />;
  if (view === "Attendance") return <AttendanceView />;
  if (view === "Reports") return <ReportsView />;
  if (view === "Task Queue") return <TaskQueueView onNewDispatch={onNewDispatch} />;
  return <CommandCenter onNewDispatch={onNewDispatch} />;
}

function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: React.ReactNode }) {
  return <div className="flex flex-wrap items-end justify-between gap-3"><div>{eyebrow && <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">{eyebrow}</div>}<h2 className="mt-1 text-xl font-bold tracking-tight text-ink md:text-2xl">{title}</h2>{description && <p className="mt-1 text-sm text-soft">{description}</p>}</div>{action}</div>;
}

function KpiCard({ label, value, detail, tone = "default", icon: Icon }: { label: string; value: string; detail: string; tone?: "default" | "success" | "warning" | "danger"; icon: typeof Activity }) {
  const toneClass = { default: "text-electric", success: "text-emerald", warning: "text-amber", danger: "text-red" }[tone];
  return <div className="animate-rise rounded-xl border border-hair bg-background/65 p-4 shadow-sm backdrop-blur-xl"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-wider text-soft">{label}</span><Icon className={cn("size-4", toneClass)} /></div><div className="mt-3 font-mono text-[26px] font-semibold leading-none text-ink">{value}</div><div className={cn("mt-2 text-[11px] font-medium", toneClass)}>{detail}</div></div>;
}

function CommandCenter({ onNewDispatch }: { onNewDispatch: () => void }) {
  const bars = ["h-[62%]", "h-[78%]", "h-[54%]", "h-[88%]", "h-[70%]", "h-[30%]"];
  return <>
    <SectionHeading eyebrow="Executive operations · WTD" title="Command Center" description="Dispatch, NDT inspections, AMC commitments, and SLA health in one operating view." action={<Button className="bg-navy text-primary-foreground hover:bg-navy-soft" onClick={onNewDispatch}><FilePlus2 />New dispatch</Button>} />
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6"><KpiCard label="Open Tasks" value="47" detail="+6 vs yesterday" icon={ClipboardCheck} /><KpiCard label="Submitted" value="18" detail="4 awaiting review" icon={Send} tone="success" /><KpiCard label="Closed Tasks" value="1,284" detail="96.4% SLA on time" icon={CheckCircle2} tone="success" /><KpiCard label="Unassigned" value="12" detail="3 urgent requests" icon={UserRound} tone="warning" /><KpiCard label="Pending" value="128" detail="18 breach risk" icon={Clock3} tone="warning" /><KpiCard label="Lifetime Tasks" value="8,642" detail="Since Jan 2022" icon={Activity} /></section>
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div className="space-y-5 xl:col-span-2">
        <section className="rounded-xl border border-hair bg-background/65 p-5 shadow-sm backdrop-blur-xl"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink">Workload &amp; SLA</h3><p className="font-mono text-[11px] text-soft">Last 7 days · completed vs in progress</p></div><Badge className="bg-electric-soft text-electric">WTD · MTD · YTD</Badge></div><div className="mt-5 flex h-44 items-end gap-3">{bars.map((bar, index) => <div key={bar} className="flex flex-1 flex-col items-center gap-2"><div className="flex h-full w-full items-end gap-1"><div className={cn("flex-1 rounded-t bg-electric/85", bar)} /><div className={cn("flex-1 rounded-t bg-navy/75", index === 0 ? "h-[34%]" : index === 1 ? "h-[48%]" : index === 2 ? "h-[60%]" : index === 3 ? "h-[40%]" : index === 4 ? "h-[52%]" : "h-[22%]")} /></div><span className="font-mono text-[10px] text-soft">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][index]}</span></div>)}</div><div className="mt-4 flex flex-wrap items-center gap-4 border-t border-hair/70 pt-3 text-[11px] text-soft"><span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-electric" />Completed</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-navy/70" />In progress</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-amber" />At risk</span></div></section>
        <DispatchTable />
      </div>
      <div className="space-y-5"><RequestDesk /><FieldCue /></div>
    </div>
  </>;
}

function DispatchTable() {
  return <section className="overflow-hidden rounded-xl border border-hair bg-background/65 shadow-sm backdrop-blur-xl"><div className="flex items-center justify-between px-5 py-4"><div><h3 className="text-sm font-bold text-ink">Dispatch Queue</h3><p className="font-mono text-[11px] text-soft">Priority-sorted · SLA countdown live</p></div><Button variant="outline" size="sm"><SlidersHorizontal />Filter</Button></div><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-xs"><thead><tr className="border-y border-hair/70 font-mono text-[10px] uppercase tracking-wider text-soft"><th className="px-5 py-2.5 font-medium">Job</th><th className="px-3 py-2.5 font-medium">Method</th><th className="px-3 py-2.5 font-medium">Engineer</th><th className="px-3 py-2.5 font-medium">SLA</th><th className="px-5 py-2.5 text-right font-medium">Status</th></tr></thead><tbody className="divide-y divide-hair/60">{jobs.map((job) => <tr key={job.id} className="transition-colors hover:bg-electric-soft/55"><td className="px-5 py-3"><div className="font-semibold text-ink">{job.id}</div><div className="text-soft">{job.asset}</div></td><td className="px-3 py-3 font-mono text-ink">{job.method}</td><td className="px-3 py-3 text-soft">{job.engineer}</td><td className={cn("px-3 py-3 font-mono", job.tone === "danger" ? "text-red" : job.tone === "warning" ? "text-amber" : "text-soft")}>{job.sla}</td><td className="px-5 py-3 text-right"><Badge className={cn("font-mono text-[10px]", job.tone === "danger" ? "bg-red/10 text-red" : job.tone === "warning" ? "bg-amber/10 text-amber" : "bg-emerald/10 text-emerald")}>{job.status}</Badge></td></tr>)}</tbody></table></div></section>;
}

function RequestDesk() { return <section className="rounded-xl border border-hair bg-background/65 p-5 shadow-sm backdrop-blur-xl"><div className="flex items-center justify-between"><h3 className="text-sm font-bold text-ink">Customer Request Desk</h3><Badge className="bg-amber/10 text-amber">3 open</Badge></div><div className="mt-4 space-y-3"><Request id="REQ-0931" status="PENDING" tone="warning" text="Emergency RT on reactor cooling pump, Unit 2" /><Request id="REQ-0929" status="REPLY SENT" tone="success" text="AMC renewal quote, annual UT scope" /><Request id="REQ-0927" status="NEW" tone="danger" text="Line-down complaint · forging press F-12" /></div><Button variant="link" className="mt-3 h-auto px-0 text-electric">Open request desk <ArrowRight /></Button></section>; }
function Request({ id, status, tone, text }: { id: string; status: string; tone: "warning" | "success" | "danger"; text: string }) { return <div className="rounded-lg border border-hair/70 bg-background/55 p-3"><div className="flex items-center justify-between"><span className="font-mono text-[11px] font-semibold text-ink">{id}</span><Badge className={cn("font-mono text-[9px]", tone === "warning" ? "bg-amber/10 text-amber" : tone === "danger" ? "bg-red/10 text-red" : "bg-emerald/10 text-emerald")}>{status}</Badge></div><p className="mt-1 text-xs text-soft">{text}</p></div>; }
function FieldCue() { return <section className="rounded-xl border border-navy bg-navy p-5 shadow-sm"><div className="flex items-center gap-2"><span className="live-dot size-1.5 rounded-full bg-emerald" /><h3 className="text-sm font-bold text-primary-foreground">Field Engineer</h3></div><p className="mt-1 text-[11px] text-primary-foreground/55">R. Anand is on site at Aerospace Forging Plant · Unit 4.</p><div className="mt-4 rounded-lg bg-primary-foreground/5 p-3 ring-1 ring-primary-foreground/10"><div className="font-mono text-[10px] text-primary-foreground/45">CURRENT JOB</div><div className="mt-1 text-sm font-semibold text-primary-foreground">NDT-4821 · UT weld seam</div><div className="mt-3 flex gap-2"><Button className="flex-1 bg-electric text-primary-foreground hover:bg-electric/90">Open field view</Button><Button variant="ghost" className="bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/15">Log defect</Button></div></div></section>; }

function TaskQueueView({ onNewDispatch }: { onNewDispatch: () => void }) { return <><SectionHeading eyebrow="Dispatch operations" title="Task Queue" description="Create, assign, schedule, and monitor every inspection and after-sales task." action={<Button className="bg-navy text-primary-foreground hover:bg-navy-soft" onClick={onNewDispatch}><FilePlus2 />Create task</Button>} /><div className="grid grid-cols-2 gap-3 md:grid-cols-4"><KpiCard label="Unassigned" value="12" detail="Needs dispatch" tone="warning" icon={UserRound} /><KpiCard label="Scheduled" value="31" detail="Next 72 hours" icon={CalendarDays} /><KpiCard label="In Progress" value="18" detail="14 crews on site" icon={Activity} /><KpiCard label="Report Pending" value="7" detail="Manager review" tone="warning" icon={FileCheck2} /></div><DispatchTable /></>; }

function EngineerView() { const [checkedIn, setCheckedIn] = useState(false); const [remark, setRemark] = useState(""); const [saved, setSaved] = useState(false); return <><SectionHeading eyebrow="Mobile field interface" title="Engineer Workbench" description="Your assigned inspection workflow for Aerospace Forging Plant · Unit 4." action={<Badge className="bg-emerald/10 text-emerald"><span className="live-dot mr-1.5 size-1.5 rounded-full bg-emerald" />{checkedIn ? "On site" : "Ready to check in"}</Badge>} /><div className="grid grid-cols-1 gap-5 lg:grid-cols-3"><div className="space-y-5 lg:col-span-2"><section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="font-mono text-[11px] text-electric">NDT-4821 · INSPECTION TASK</div><h3 className="mt-1 text-lg font-bold text-ink">Boiler drum weld seam UT</h3><p className="mt-1 text-sm text-soft">Aerospace Forging Plant · Unit 4 · Scheduled 09:30–13:00</p></div><Badge className="bg-amber/10 text-amber">IN PROGRESS</Badge></div><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{[["Customer", "Aerospace Forging"], ["Technique", "UT + VT"], ["Standard", "ASME V"], ["SLA left", "42 min"]].map(([label, value]) => <div key={label} className="rounded-lg bg-canvas p-3"><div className="font-mono text-[10px] uppercase text-soft">{label}</div><div className="mt-1 text-sm font-semibold text-ink">{value}</div></div>)}</div><div className="mt-5 flex h-32 items-center justify-center rounded-lg border border-dashed border-electric/30 bg-electric-soft/45"><div className="text-center"><MapPin className="mx-auto size-7 text-electric" /><p className="mt-1 text-sm font-semibold text-ink">Site geofence · 18 m from target</p><p className="font-mono text-[10px] text-soft">23.0225° N · 72.5714° E</p></div></div><div className="mt-4 flex flex-wrap gap-2"><Button className={cn("bg-electric text-primary-foreground hover:bg-electric/90", checkedIn && "bg-emerald hover:bg-emerald/90")} onClick={() => setCheckedIn(true)} disabled={checkedIn}><MapPin />{checkedIn ? "Checked in · 09:42" : "Geo check-in"}</Button><Button variant="outline" disabled={!checkedIn} onClick={() => setCheckedIn(false)}><MapPin />Check out</Button><Button variant="outline"><Download />Upload evidence</Button></div></section><section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink">Stage-wise remarks &amp; evidence</h3><p className="font-mono text-[11px] text-soft">Capture notes for audit-ready reporting</p></div><Badge className="bg-electric-soft text-electric">3 stages</Badge></div><div className="mt-4 grid gap-3 sm:grid-cols-3">{["Pre-test setup", "Active inspection", "Post-test summary"].map((stage, index) => <div key={stage} className="rounded-lg border border-hair bg-background p-3"><div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-electric-soft font-mono text-[10px] text-electric">0{index + 1}</span><span className="text-xs font-semibold text-ink">{stage}</span></div><p className="mt-3 text-[11px] text-soft">{index === 1 ? "2 evidence files attached" : "Pending field note"}</p></div>)}</div><Textarea value={remark} onChange={(event) => setRemark(event.target.value)} className="mt-4 min-h-24 bg-background" placeholder="Add an inspection remark, root cause note, or corrective action..." /><div className="mt-3 flex justify-end"><Button onClick={() => { setSaved(true); setRemark(""); }} className="bg-navy text-primary-foreground hover:bg-navy-soft"><Send />{saved ? "Remark saved" : "Save remark"}</Button></div></section></div><div className="space-y-5"><EquipmentPanel /><ReportPanel /></div></div></>; }

function EquipmentPanel() { return <section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink">Equipment checkout</h3><p className="font-mono text-[11px] text-soft">Mandatory for inspection tasks</p></div><PackageCheck className="size-5 text-electric" /></div><div className="mt-4 space-y-3">{equipment.map((tool) => <div key={tool.serial} className="rounded-lg border border-hair p-3"><div className="flex items-start gap-2"><Wrench className={cn("mt-0.5 size-4", tool.warning ? "text-amber" : "text-emerald")} /><div className="min-w-0"><div className="text-xs font-semibold text-ink">{tool.name}</div><div className="font-mono text-[10px] text-soft">{tool.serial}</div><div className={cn("mt-1 text-[10px]", tool.warning ? "text-amber" : "text-emerald")}>{tool.valid}</div></div></div></div>)}</div><Button className="mt-4 w-full bg-navy text-primary-foreground hover:bg-navy-soft"><PackageCheck />Confirm checkout</Button></section>; }
function ReportPanel() { return <section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm"><div className="flex items-center gap-2"><FileCheck2 className="size-5 text-emerald" /><h3 className="text-sm font-bold text-ink">Report closure</h3></div><div className="mt-4 space-y-3 text-xs"><div className="flex items-center justify-between"><span className="text-soft">Testing standard</span><span className="font-semibold text-ink">ASME V · ISO 9712</span></div><div className="flex items-center justify-between"><span className="text-soft">Defects recorded</span><span className="font-semibold text-ink">2 indications</span></div><div className="flex items-center justify-between"><span className="text-soft">Final verdict</span><Badge className="bg-amber/10 text-amber">Conditional</Badge></div></div><Button variant="outline" className="mt-4 w-full"><FileCheck2 />Generate certified PDF</Button></section>; }

function CustomerView({ requestSent, onRequestSent }: { requestSent: boolean; onRequestSent: () => void }) { const [query, setQuery] = useState(""); const filtered = useMemo(() => ["REQ-0931 · Reactor cooling pump", "REQ-0929 · AMC renewal quote", "REQ-0914 · Forging press alignment"].filter((item) => item.toLowerCase().includes(query.toLowerCase())), [query]); return <><SectionHeading eyebrow="Customer portal · Aerospace Forging Industries" title="Customer Request Desk" description="Raise a service request, see simple status updates, and download certified inspection reports." action={<Badge className="bg-electric-soft text-electric"><Building2 className="mr-1.5 size-3.5" />AFI · 4 sites</Badge>} /><div className="grid grid-cols-1 gap-5 lg:grid-cols-5"><section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm lg:col-span-3"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink">Book a complaint</h3><p className="mt-1 text-xs text-soft">Our dispatcher will confirm the response window.</p></div><FilePlus2 className="size-5 text-electric" /></div>{requestSent ? <div className="mt-5 rounded-lg border border-emerald/30 bg-emerald/10 p-4"><div className="flex items-center gap-2 text-sm font-semibold text-emerald"><CheckCircle2 className="size-4" />Request REQ-0932 submitted</div><p className="mt-1 text-xs text-soft">A Satyakiran dispatcher will respond within 30 minutes.</p><Button variant="link" className="mt-2 h-auto px-0 text-emerald" onClick={onRequestSent}>Book another request</Button></div> : <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs font-medium text-ink">Customer site<select className="mt-1.5 h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-ink"><option>Aerospace Forging · Unit 4</option><option>Aerospace Forging · Unit 2</option><option>Forging Lab · Quality Block</option></select></label><label className="text-xs font-medium text-ink">Target machine<Input className="mt-1.5" placeholder="e.g. Press F-12" /></label><label className="text-xs font-medium text-ink sm:col-span-2">Issue description<Textarea className="mt-1.5 min-h-24" placeholder="Describe the machine issue or inspection requirement..." /></label><label className="text-xs font-medium text-ink">Preferred date<Input className="mt-1.5" type="date" /></label><label className="text-xs font-medium text-ink">Urgency<select className="mt-1.5 h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-ink"><option>Medium</option><option>High</option><option>Line Down</option><option>Low</option></select></label><div className="sm:col-span-2"><Button className="bg-electric text-primary-foreground hover:bg-electric/90" onClick={onRequestSent}><Send />Submit service request</Button></div></div>}</section><section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm lg:col-span-2"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink">My requests &amp; reports</h3><p className="font-mono text-[11px] text-soft">Status-only view · no live tracking</p></div><Search className="size-4 text-soft" /></div><Input className="mt-4" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search request ID" /> <div className="mt-4 space-y-3">{filtered.map((item, index) => <div key={item} className="rounded-lg border border-hair p-3"><div className="flex items-center justify-between gap-2"><span className="text-xs font-semibold text-ink">{item}</span><Badge className={cn("text-[10px]", index === 0 ? "bg-amber/10 text-amber" : "bg-emerald/10 text-emerald")}>{index === 0 ? "IN PROGRESS" : "CLOSED"}</Badge></div><div className="mt-2 flex items-center justify-between text-[11px] text-soft"><span>{index === 0 ? "Assigned to Satyakiran team" : "Report certified"}</span>{index > 0 && <Button variant="link" size="sm" className="h-auto px-0 text-electric"><Download />PDF report</Button>}</div></div>)}</div></section></div></>; }

function AttendanceView() { return <><SectionHeading eyebrow="Field operations" title="Attendance & Location Log" description="Check-in/out, geofence validation, on-site hours, and distance travelled." action={<Button variant="outline"><Download />Export log</Button>} /><div className="grid grid-cols-2 gap-3 md:grid-cols-4"><KpiCard label="Engineers on site" value="14" detail="3 en route" tone="success" icon={MapPin} /><KpiCard label="Geofence passes" value="96.8%" detail="Last 30 days" tone="success" icon={ShieldCheck} /><KpiCard label="Hours logged" value="286h" detail="This week" icon={Clock3} /><KpiCard label="Distance travelled" value="1,842 km" detail="This month" icon={Truck} /></div><section className="overflow-hidden rounded-xl border border-hair bg-background/70 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair px-5 py-4"><div><h3 className="text-sm font-bold text-ink">Engineer check-in/out register</h3><p className="font-mono text-[11px] text-soft">14 Sep 2026 · filtered by active shift</p></div><div className="flex gap-2"><Button variant="outline" size="sm"><CalendarDays />Date range</Button><Button variant="outline" size="sm"><Search />Engineer</Button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-xs"><thead><tr className="border-b border-hair font-mono text-[10px] uppercase tracking-wider text-soft"><th className="px-5 py-3">Engineer</th><th className="px-3 py-3">Site</th><th className="px-3 py-3">Check-in</th><th className="px-3 py-3">Check-out</th><th className="px-3 py-3">Hours</th><th className="px-5 py-3 text-right">Geofence</th></tr></thead><tbody className="divide-y divide-hair/60">{[["R. Anand", "Aerospace Forging · Unit 4", "09:42", "—", "03:18", "PASS"], ["M. Kulkarni", "Gujarat Alloy · Plant 2", "08:58", "12:36", "03:38", "PASS"], ["S. Hegde", "Vadhavan Yard", "08:31", "—", "04:29", "PASS"], ["A. Rao", "Dahej Compressor Bay", "07:54", "11:42", "03:48", "REVIEW"]].map((row) => <tr key={row[0]}><td className="px-5 py-3 font-semibold text-ink">{row[0]}</td>{row.slice(1, 5).map((cell) => <td key={cell} className="px-3 py-3 text-soft">{cell}</td>)}<td className="px-5 py-3 text-right"><Badge className={cn("font-mono text-[10px]", row[5] === "PASS" ? "bg-emerald/10 text-emerald" : "bg-amber/10 text-amber")}>{row[5]}</Badge></td></tr>)}</tbody></table></div></section></>; }

function ReportsView() { return <><SectionHeading eyebrow="Analytics & audit" title="Reports & Insights" description="Decision-ready reporting across engineers, tasks, projects, and audit history." /><div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">{[["Engineer performance", "Completed jobs, effort, customer rating, certifications", UsersRound], ["Overdue tasks", "Tasks beyond response or resolution SLA", AlertTriangle], ["Effort analysis", "Planned vs actual hours across active work", BarChart3], ["Active live jobs", "Current field sessions and check-in status", RadioTower], ["Allocation matrix", "User, customer, project, and contract allocation", Building2], ["Audit trail", "Immutable activity and manager sign-off history", BookOpenCheck]].map(([title, text, Icon]) => <div key={String(title)} className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm"><div className="flex size-10 items-center justify-center rounded-lg bg-electric-soft text-electric"><Icon /></div><h3 className="mt-4 text-sm font-bold text-ink">{title}</h3><p className="mt-1 text-xs leading-5 text-soft">{text}</p><Button variant="link" className="mt-3 h-auto px-0 text-electric">Open report <ArrowRight /></Button></div>)}</div><section className="rounded-xl border border-hair bg-background/70 p-5 shadow-sm"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink">SLA compliance by customer tier</h3><p className="font-mono text-[11px] text-soft">Rolling 30-day performance</p></div><Badge className="bg-emerald/10 text-emerald">96.4% overall</Badge></div><div className="mt-5 space-y-4">{[["Strategic · Aerospace & Defence", "98.1%", "w-[98%]"], ["Enterprise · Heavy Manufacturing", "96.4%", "w-[96%]"], ["Standard · General Industry", "91.8%", "w-[91%]"]].map(([label, value, width]) => <div key={label}><div className="flex justify-between text-xs"><span className="font-medium text-ink">{label}</span><span className="font-mono text-emerald">{value}</span></div><div className="mt-1.5 h-2 rounded-full bg-canvas"><div className={cn("h-full rounded-full bg-emerald", width)} /></div></div>)}</div></section></>; }