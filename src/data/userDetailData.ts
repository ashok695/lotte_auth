/* ═══════════════════════════════════════════════════════════════════
   Hardcoded detail data for a single user — mapped by userId.
   This is separate from licenseData.ts to keep concerns clean.
   ═══════════════════════════════════════════════════════════════════ */

/* ── Section 1: User Details ─────────────────────────────────── */
export interface UserInfo {
  username: string;
  userType: string;
  firstName: string;
  lastName: string;
  sapId: string;
  emailId: string;
  status: "Active" | "Inactive" | "Locked";
  lastLogin: string;
  inferredLicense: string;
  fueValue: number;
}

/* ── Section 2: Authorization Summary ────────────────────────── */
export interface AuthSummary {
  totalRoles: number;
  activeRoles: number;
  authObjects: number;
  unusedAuthObjects: number;
  transactions: number;
  usageRate: number;               // 0–100 %
  usageRateInfo: string;           // tooltip text
}

/* ── Section 3: Role Activity Usage Overview ─────────────────── */
export interface RoleActivityOverview {
  executedTransactions: number;
  rolesAnalyzed: number;
  assignedActivities: number;
  unusedActivities: number;
}

/* ── Section 4: Activity Usage Rate ──────────────────────────── */
export interface ActivityUsageRate {
  percentage: number;              // 0–100
  label: string;
}

/* ── Section 5: Assigned Authorization Objects (tree) ────────── */
export interface AuthActivity {
  activity: string;
  description: string;
  values: string;
}

export interface AuthObjectNode {
  authObj: string;
  field: string;
  activities: AuthActivity[];
}

/* ── Section 6: Role Authorization Breakdown (tree) ──────────── */
export interface RoleAuthDetail {
  authObj: string;
  usedCount: number;
  unusedCount: number;
  authActivities: number;
  usagePercent: number;
}

export interface RoleBreakdown {
  roleName: string;
  authObjects: RoleAuthDetail[];
}

/* ── Section 7: Top Transaction Codes ────────────────────────── */
export interface TransactionCode {
  tCode: string;
  executionCount: number;
  activity: string;
  source: string;
  confidence: "High" | "Medium" | "Low";
}

/* ── Full detail payload ─────────────────────────────────────── */
export interface UserDetailData {
  userInfo: UserInfo;
  authSummary: AuthSummary;
  roleActivityOverview: RoleActivityOverview;
  activityUsageRate: ActivityUsageRate;
  assignedAuthObjects: AuthObjectNode[];
  roleBreakdown: RoleBreakdown[];
  topTransactions: TransactionCode[];
}

/* ═══════════════════════════════════════════════════════════════════
   Hardcoded data — keyed by userId
   ═══════════════════════════════════════════════════════════════════ */

export const userDetailMap: Record<string, UserDetailData> = {
  "1": {
    /* ── 1. User Details ───────────────────────────────────── */
    userInfo: {
      username: "ANANYA_S",
      userType: "Dialog",
      firstName: "Ananya",
      lastName: "Sharma",
      sapId: "SAP00101",
      emailId: "ananya.sharma@corp.com",
      status: "Active",
      lastLogin: "2026-04-08 09:32:14",
      inferredLicense: "Professional",
      fueValue: 1.0,
    },

    /* ── 2. Authorization Summary ──────────────────────────── */
    authSummary: {
      totalRoles: 2,
      activeRoles: 2,
      authObjects: 5,
      unusedAuthObjects: 1,
      transactions: 18,
      usageRate: 72,
      usageRateInfo:
        "Usage Rate = (Used Auth Activities / Total Assigned Auth Activities) × 100. Calculated from the last 90 days of authorization trace data.",
    },

    /* ── 3. Role Activity Usage Overview ───────────────────── */
    roleActivityOverview: {
      executedTransactions: 14,
      rolesAnalyzed: 2,
      assignedActivities: 32,
      unusedActivities: 9,
    },

    /* ── 4. Activity Usage Rate ────────────────────────────── */
    activityUsageRate: {
      percentage: 72,
      label: "72% of assigned activities were used in the last 90 days",
    },

    /* ── 5. Assigned Authorization Objects ──────────────────── */
    assignedAuthObjects: [
      {
        authObj: "F_BKPF_BUK",
        field: "BUKRS",
        activities: [
          { activity: "01", description: "Create", values: "1000" },
          { activity: "02", description: "Change", values: "1000" },
          { activity: "03", description: "Display", values: "1000" },
        ],
      },
      {
        authObj: "F_BKPF_GSB",
        field: "GSBER",
        activities: [
          { activity: "01", description: "Create", values: "0001,0002" },
          { activity: "03", description: "Display", values: "0001,0002" },
        ],
      },
      {
        authObj: "F_LFA1_BUK",
        field: "BUKRS",
        activities: [
          { activity: "01", description: "Create", values: "1000" },
          { activity: "02", description: "Change", values: "1000" },
          { activity: "03", description: "Display", values: "1000" },
          { activity: "06", description: "Delete", values: "1000" },
        ],
      },
      {
        authObj: "F_BKPF_KOA",
        field: "KOART",
        activities: [
          { activity: "03", description: "Display", values: "D,K" },
        ],
      },
      {
        authObj: "F_BNKA_BUK",
        field: "BUKRS",
        activities: [
          { activity: "01", description: "Create", values: "1000" },
          { activity: "03", description: "Display", values: "1000" },
        ],
      },
    ],

    /* ── 6. Role Authorization Breakdown ────────────────────── */
    roleBreakdown: [
      {
        roleName: "Z_FI_GL_ANALYST",
        authObjects: [
          { authObj: "F_BKPF_BUK", usedCount: 3, unusedCount: 0, authActivities: 3, usagePercent: 100  },
          { authObj: "F_BKPF_GSB", usedCount: 1, unusedCount: 1, authActivities: 2, usagePercent: 50   },
        ],
      },
      {
        roleName: "Z_FI_AP_CLERK",
        authObjects: [
          { authObj: "F_LFA1_BUK", usedCount: 3, unusedCount: 1, authActivities: 4, usagePercent: 75   },
          { authObj: "F_BKPF_KOA", usedCount: 1, unusedCount: 0, authActivities: 1, usagePercent: 100  },
          { authObj: "F_BNKA_BUK", usedCount: 1, unusedCount: 1, authActivities: 2, usagePercent: 50   },
        ],
      },
    ],

    /* ── 7. Top Transaction Codes ──────────────────────────── */
    topTransactions: [
      { tCode: "FB01",  executionCount: 142, activity: "Create Document",         source: "Auth Trace", confidence: "High"   },
      { tCode: "FB03",  executionCount: 128, activity: "Display Document",         source: "Auth Trace", confidence: "High"   },
      { tCode: "FBL1N", executionCount: 97,  activity: "Vendor Line Items",        source: "Auth Trace", confidence: "High"   },
      { tCode: "FB02",  executionCount: 84,  activity: "Change Document",          source: "Auth Trace", confidence: "High"   },
      { tCode: "FK01",  executionCount: 63,  activity: "Create Vendor",            source: "Auth Trace", confidence: "Medium" },
      { tCode: "FK02",  executionCount: 51,  activity: "Change Vendor",            source: "Auth Trace", confidence: "Medium" },
      { tCode: "FK03",  executionCount: 48,  activity: "Display Vendor",           source: "Auth Trace", confidence: "High"   },
      { tCode: "FBL3N", executionCount: 39,  activity: "G/L Line Items",           source: "Auth Trace", confidence: "Medium" },
      { tCode: "FS00",  executionCount: 22,  activity: "G/L Account Master",       source: "Auth Trace", confidence: "Medium" },
      { tCode: "FBCJ",  executionCount: 8,   activity: "Cash Journal",             source: "Auth Trace", confidence: "Low"    },
    ],
  },
};

/** Look up detail data. Falls back to userId "1" for demo. */
export function getUserDetail(userId: string): UserDetailData {
  return userDetailMap[userId] ?? userDetailMap["1"];
}
