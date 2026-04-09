import { Fragment, useState } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useParams, useNavigate } from "react-router-dom";
import { getUserDetail } from "@/data/userDetailData";
import { users } from "@/data/licenseData";
import AppBreadcrumb from "@/components/AppBreadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  AuthObjectNode,
  RoleBreakdown,
  TransactionCode,
} from "@/data/userDetailData";

/* ═══════════════════════════════════════════════════════════════════
   Usage Gauge — clean donut
   ═══════════════════════════════════════════════════════════════════ */
function UsageGauge({ percentage, size = 56 }: { percentage: number; size?: number }) {
  const sw = 5;
  const r = (size - sw * 2) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (percentage / 100) * c;
  const color = percentage >= 75 ? "#22c55e" : percentage >= 50 ? "#2563eb" : "#ef4444";
  const cx = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
      <circle cx={cx} cy={cx} r={r} fill="none" stroke="#f1f5f9" strokeWidth={sw} />
      <circle cx={cx} cy={cx} r={r} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round" transform={`rotate(-90 ${cx} ${cx})`} className="transition-all duration-700" />
      <text x={cx} y={cx + 4} textAnchor="middle" className="fill-foreground font-bold" fontSize="13">{percentage}%</text>
    </svg>
  );
}

function InfoTooltip({
  content,
  widthClassName = "w-72",
  side = "top",
}: {
  content: string;
  widthClassName?: string;
  side?: "top" | "right" | "bottom" | "left";
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <button
          type="button"
          aria-label="More information"
          className="inline-flex h-4 w-4 items-center justify-center rounded-sm text-slate-300 transition-colors hover:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <HelpCircle size={12} />
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side={side}
          align="start"
          sideOffset={8}
          collisionPadding={12}
          className={cn(
            "z-[100] rounded-lg bg-slate-900 px-3 py-2 text-[11px] leading-relaxed text-white shadow-xl",
            widthClassName
          )}
        >
          {content}
          <Tooltip.Arrow className="fill-slate-900" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Auth Objects Tree
   ═══════════════════════════════════════════════════════════════════ */
function AuthObjectsTree({ data }: { data: AuthObjectNode[] }) {
  const [exp, setExp] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setExp((p) => ({ ...p, [k]: !p[k] }));
  return (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="border-b border-slate-200">
          {["Auth Object", "Field", "Activity", "Description", "Values"].map((h) => (
            <th key={h} className="px-4 py-2.5 text-left text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((ao) => {
          const open = exp[ao.authObj] ?? false;
          return (
            <Fragment key={ao.authObj}>
              <tr onClick={() => toggle(ao.authObj)} className="border-b border-slate-100 hover:bg-slate-50/50 cursor-pointer transition-colors">
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    {open ? <ChevronDown size={13} className="text-primary" /> : <ChevronRight size={13} className="text-slate-400" />}
                    <span className="font-mono text-xs text-primary font-medium">{ao.authObj}</span>
                  </div>
                </td>
                <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{ao.field}</td>
                <td className="px-4 py-2.5 text-xs text-slate-400">{ao.activities.length} activities</td>
                <td /><td />
              </tr>
              {open && ao.activities.map((a, i) => (
                <tr key={`${ao.authObj}-${i}`} className="border-b border-slate-50 bg-slate-50/40">
                  <td className="pl-10 px-4 py-2" /><td />
                  <td className="px-4 py-2 font-mono text-xs text-slate-600">{a.activity}</td>
                  <td className="px-4 py-2 text-xs text-slate-500">{a.description}</td>
                  <td className="px-4 py-2 text-xs text-slate-500">{a.values}</td>
                </tr>
              ))}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}

type RoleBreakdownAuthLookup = Record<
  string,
  {
    fieldName: string;
    value: string;
  }
>;

/* ═══════════════════════════════════════════════════════════════════
   Role Breakdown Tree
   ═══════════════════════════════════════════════════════════════════ */
function RoleBreakdownTree({
  data,
  authLookup,
  license,
}: {
  data: RoleBreakdown[];
  authLookup: RoleBreakdownAuthLookup;
  license: string;
}) {
  const [exp, setExp] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setExp((p) => ({ ...p, [k]: !p[k] }));
  return (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="border-b border-slate-200">
          {["Role", "Auth Object", "Field Name", "Value", "Usage", "License", "Used", "Unused", "Activities"].map((h) => (
            <th key={h} className="px-4 py-2.5 text-left text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((role) => {
          const open = exp[role.roleName] ?? false;
          return (
            <Fragment key={role.roleName}>
              <tr onClick={() => toggle(role.roleName)} className="border-b border-slate-100 hover:bg-slate-50/50 cursor-pointer transition-colors">
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    {open ? <ChevronDown size={13} className="text-primary" /> : <ChevronRight size={13} className="text-slate-400" />}
                    <span className="text-[13px] font-medium text-foreground">{role.roleName}</span>
                  </div>
                </td>
                <td className="px-4 py-2.5 text-xs text-slate-400">{role.authObjects.length} objects</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
                <td className="px-4 py-2.5 text-xs text-slate-300">-</td>
              </tr>
              {open && role.authObjects.map((ao, i) => {
                const meta = authLookup[ao.authObj];
                return (
                <tr key={`${role.roleName}-${i}`} className="border-b border-slate-50 bg-slate-50/40">
                  <td className="pl-10 px-4 py-2" />
                  <td className="px-4 py-2 font-mono text-xs text-primary/70">{ao.authObj}</td>
                  <td className="px-4 py-2 text-xs text-slate-600">{meta?.fieldName ?? "-"}</td>
                  <td className="px-4 py-2 text-xs text-slate-600">{meta?.value ?? "-"}</td>
                  <td className="px-4 py-2">
                    <Badge variant={ao.usedCount > 0 ? "success" : "destructive"}>{ao.usedCount > 0 ? "Yes" : "No"}</Badge>
                  </td>
                  <td className="px-4 py-2 text-xs text-slate-600">{license}</td>
                  <td className="px-4 py-2 text-xs font-medium text-emerald-600">{ao.usedCount}</td>
                  <td className="px-4 py-2 text-xs font-medium text-red-500">{ao.unusedCount}</td>
                  <td className="px-4 py-2 text-xs text-foreground">{ao.authActivities}</td>
                </tr>
              );
              })}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Transaction Table
   ═══════════════════════════════════════════════════════════════════ */
function TransactionsTable({ data }: { data: TransactionCode[] }) {
  return (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="border-b border-slate-200">
          {["T-Code", "Executions", "Activity", "Source", "Confidence"].map((h) => (
            <th key={h} className="px-4 py-2.5 text-left text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((t) => (
          <tr key={t.tCode} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
            <td className="px-4 py-2.5 font-mono text-xs text-primary font-medium">{t.tCode}</td>
            <td className="px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-primary/50" style={{ width: `${Math.min(100, (t.executionCount / 150) * 100)}%` }} />
                </div>
                <span className="text-xs font-medium text-foreground tabular-nums">{t.executionCount}</span>
              </div>
            </td>
            <td className="px-4 py-2.5 text-xs text-slate-600">{t.activity}</td>
            <td className="px-4 py-2.5 text-xs text-slate-400">{t.source}</td>
            <td className="px-4 py-2.5">
              <Badge variant={t.confidence === "High" ? "success" : t.confidence === "Medium" ? "info" : "warning"}>{t.confidence}</Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ██  MAIN PAGE
   ═══════════════════════════════════════════════════════════════════ */

export default function UserDetail() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const baseUser = users.find((usr) => usr.id === userId);
  const detail = getUserDetail(userId ?? "1");

  if (!baseUser) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground mb-2">User not found</p>
          <Button variant="outline" onClick={() => navigate("/")}><ArrowLeft size={14} /> Back to list</Button>
        </div>
      </div>
    );
  }

  const { userInfo: ui, authSummary: authSum, roleActivityOverview: raov, activityUsageRate: aur, assignedAuthObjects, roleBreakdown, topTransactions } = detail;
  const roleBreakdownAuthLookup = assignedAuthObjects.reduce<RoleBreakdownAuthLookup>((acc, authObject) => {
    const values = Array.from(new Set(authObject.activities.map((activity) => activity.values).filter(Boolean)));
    acc[authObject.authObj] = {
      fieldName: authObject.field,
      value: values.join(", ") || "-",
    };
    return acc;
  }, {});
  const roleLicense = baseUser.licenseType ?? ui.inferredLicense;
  const usedActivities = Math.max(raov.assignedActivities - raov.unusedActivities, 0);
  const unusedActivitiesInfo =
    `Unused Activities = Assigned Activities (${raov.assignedActivities}) - Used Activities (${usedActivities}). ` +
    "Used activities are the assigned authorization activities observed in the last 90 days of trace data. " +
    "Any assigned activity with no matching usage is counted as unused.";

  return (
    <Tooltip.Provider delayDuration={120}>
    <div className="flex flex-col h-full min-h-0 overflow-auto bg-white">
      {/* ── Sticky Top Bar ────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 h-[52px] border-b border-slate-200 bg-white sticky top-0 z-10 shrink-0">
        <AppBreadcrumb crumbs={[{ label: "License Optimization", href: "/" }, { label: `${ui.firstName} ${ui.lastName}` }]} />
      </div>

      <div className="w-full">
        {/* ═══════════════════════════════════════════════════════
           IDENTITY SECTION
           ═══════════════════════════════════════════════════════ */}
        <div className="px-6 pt-6 pb-5 border-b border-slate-100">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="-ml-3 mb-3 text-slate-400 hover:text-foreground text-xs">
            <ArrowLeft size={13} /> Back to list
          </Button>

          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/10 shrink-0">
                <span className="text-sm font-bold text-primary">{ui.firstName[0]}{ui.lastName[0]}</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h1 className="text-[17px] font-bold text-foreground tracking-tight">{ui.firstName} {ui.lastName}</h1>
                  <Badge variant={ui.status === "Active" ? "success" : "destructive"} className="text-[10px]">{ui.status}</Badge>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5 text-[12px] text-slate-400 flex-wrap">
                  <span className="font-mono">{ui.username}</span>
                  <span>·</span>
                  <span className="font-mono">{ui.sapId}</span>
                  <span>·</span>
                  <span>{ui.userType}</span>
                  <span>·</span>
                  <span>{ui.emailId}</span>
                </div>
              </div>
            </div>

            {/* Right — inline meta */}
            <div className="flex items-center gap-8 text-[12px] shrink-0">
              <div>
                <p className="text-slate-400 text-[10px] uppercase tracking-wider mb-px">Last Login</p>
                <p className="font-semibold text-foreground tabular-nums">{ui.lastLogin}</p>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] uppercase tracking-wider mb-px">Inferred License</p>
                <Badge variant="default" className="text-[10px] mt-0.5">{ui.inferredLicense}</Badge>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] uppercase tracking-wider mb-px">FUE Value</p>
                <p className="text-lg font-bold text-foreground leading-none tabular-nums">{ui.fueValue.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
           TOP 3 KPIs — responsive row
           ═══════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1fr_1fr_320px] gap-5 px-6 py-5">
          {/* Card 1 — Authorization Summary */}
          <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm bg-white">
            <div className="bg-slate-900 px-5 py-3">
              <h3 className="text-sm font-semibold text-white tracking-wide">Authorization Summary</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                { label: "Total Roles:", val: authSum.totalRoles, color: "" },
                { label: "Used Roles:", val: authSum.activeRoles, color: "" },
                { label: "Auth Objects:", val: authSum.authObjects, color: "" },
                { label: "Unused Auth Objects:", val: authSum.unusedAuthObjects, color: "" },
                { label: "Assigned Transactions:", val: authSum.transactions, color: "" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50/60 transition-colors">
                  <span className="text-[13px] text-primary font-medium">{row.label}</span>
                  <span className={cn("text-[13px] font-semibold text-foreground tabular-nums", row.color)}>{row.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2 — Role Activity Usage Overview */}
          <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm bg-white">
            <div className="bg-slate-900 px-5 py-3">
              <h3 className="text-sm font-semibold text-white tracking-wide">Role Activity Usage Overview</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                { label: "Executed Transactions:", val: raov.executedTransactions, color: "text-amber-500" },
                { label: "Roles Analyzed:", val: raov.rolesAnalyzed, color: "" },
                { label: "Assigned Activities:", val: raov.assignedActivities, color: "" },
                { label: "Unused Activities:", val: raov.unusedActivities, color: "", info: unusedActivitiesInfo },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50/60 transition-colors">
                  <span className="flex items-center gap-1 text-[13px] text-primary font-medium">
                    {row.label}
                    {row.info && <InfoTooltip content={row.info} />}
                  </span>
                  <span className={cn("text-[13px] font-semibold text-foreground tabular-nums", row.color)}>{row.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 — Usage Statistics */}
          <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm bg-white lg:col-span-2 xl:col-span-1">
            <div className="bg-slate-900 px-5 py-3">
              <h3 className="text-sm font-semibold text-white tracking-wide">Usage Statistics</h3>
            </div>
            <div className="flex flex-col items-center justify-center py-6 px-5 gap-4">
              <UsageGauge percentage={aur.percentage} size={100} />
              <div className="text-center">
                <p className="text-sm font-semibold text-foreground">{aur.percentage}% Activity Usage</p>
                <p className="text-xs text-slate-400 mt-1 max-w-[240px] leading-snug">{aur.label}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-2 text-[10px] text-slate-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> High ≥75%</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> Mid 50-74%</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" /> Low &lt;50%</span>
              </div>
            </div>
            {/* Usage Rate footer */}
            <div className="border-t border-slate-100 px-5 py-3 flex items-center justify-between mt-auto">
              <span className="flex items-center gap-1 text-[13px] text-primary font-medium">
                Usage Rate:
                <InfoTooltip content={authSum.usageRateInfo} widthClassName="w-64" />
              </span>
              <span className="text-[13px] font-semibold text-amber-500 tabular-nums">{authSum.usageRate}%</span>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
           Below — padded layouts (Tables)
           ═══════════════════════════════════════════════════════ */}
        <div className="flex flex-col gap-5 px-6 pb-6">

          <div className="grid grid-cols-1 gap-5">
            {/* Assigned Authorization Objects */}
            <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 pt-4 pb-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-foreground">Assigned Authorization Objects</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Activities aggregated per auth object</p>
              </div>
              <div className="overflow-x-auto">
                <AuthObjectsTree data={assignedAuthObjects} />
              </div>
            </div>

            {/* Role Authorization Breakdown */}
            <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 pt-4 pb-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-foreground">Role Authorization Breakdown</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Assigned roles with usage analysis</p>
              </div>
              <div className="overflow-x-auto">
                <RoleBreakdownTree data={roleBreakdown} authLookup={roleBreakdownAuthLookup} license={roleLicense} />
              </div>
            </div>
          </div>

          {/* TOP TRANSACTION CODES */}
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="px-5 pt-4 pb-3 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-foreground">Top Transaction Codes</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">From authorization trace analysis (last 90 days)</p>
            </div>
            <div className="overflow-x-auto">
              <TransactionsTable data={topTransactions} />
            </div>
          </div>

        </div>
      </div>
    </div>
    </Tooltip.Provider>
  );
}
