import AppBreadcrumb from "@/components/AppBreadcrumb";
import LicenseTable from "@/components/LicenseTable";
import { users, kpiData } from "@/data/licenseData";
import { Users, BadgeCheck, BadgeX, KeyRound } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  sub?: string;
}

function KpiCard({ label, value, icon: Icon, sub }: KpiCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-white p-5 transition-shadow hover:shadow-sm">
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
        <Icon className="text-primary" size={20} />
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        <span className="text-2xl font-bold text-foreground leading-none">{value}</span>
        {sub && <span className="text-[11px] text-muted-foreground">{sub}</span>}
      </div>
    </div>
  );
}

export default function LicenseOptimization() {
  return (
    <div className="flex flex-col h-full min-h-0 overflow-auto bg-muted/30">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 h-[56px] border-b border-border bg-white sticky top-0 z-10 shrink-0">
        <AppBreadcrumb crumbs={[{ label: "License Optimization" }]} />
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
          Live
        </div>
      </div>

      <div className="flex flex-col gap-5 p-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10">
              <KeyRound size={14} className="text-primary" />
            </div>
            <h1 className="text-lg font-bold text-foreground">License Optimization</h1>
          </div>
          <p className="text-[13px] text-muted-foreground">
            Analyze and optimize SAP user license allocation across your organization.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard label="Total Users" value={kpiData.totalUsers} icon={Users} sub="Active in SAP system" />
          <KpiCard label="Active Licenses" value={kpiData.activeLicenses} icon={BadgeCheck} sub={`${Math.round((kpiData.activeLicenses / kpiData.totalUsers) * 100)}% utilization`} />
          <KpiCard label="Unused Licenses" value={kpiData.unusedLicenses} icon={BadgeX} sub="Eligible to reclaim" />

        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-widest px-2">User License Details</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Table Card */}
        <div className="rounded-lg border border-border bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-foreground">License Allocation Tree</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Expand any user to see their roles and authorization objects. Click "View" to open the full detail page.
            </p>
          </div>
          <LicenseTable data={users} />
        </div>
      </div>
    </div>
  );
}
