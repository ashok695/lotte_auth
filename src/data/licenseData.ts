/* ── Types ──────────────────────────────────────────────────────── */

export interface AuthObject {
  authObj: string;
  field: string;
  values: string;
}

export interface Role {
  role: string;
  authObjects: AuthObject[];
}

export interface UserRecord {
  id: string;
  firstName: string;
  lastName: string;
  sapId: string;
  emailId: string;
  user: string;
  licenseType: "Professional" | "Limited" | "Developer" | "Test";
  isUsed: boolean;
  lastLogin: string;
  inferredLicense: string;
  fueValue: number;
  roles: Role[];
}

/* ── Flat row for the main table (1 row per auth object) ─────── */
export interface FlatRow {
  userId: string;
  firstName: string;
  lastName: string;
  sapId: string;
  emailId: string;
  user: string;
  role: string;
  authObj: string;
  field: string;
  values: string;
  licenseType: string;
  isUsed: boolean;
}

/* ── Hardcoded Users ───────────────────────────────────────────── */
export const users: UserRecord[] = [
  {
    id: "1", firstName: "Ananya", lastName: "Sharma", sapId: "SAP00101", emailId: "ananya.sharma@corp.com", user: "ANANYA_S",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-08", inferredLicense: "Professional", fueValue: 1.0,
    roles: [
      { role: "Z_FI_GL_ANALYST", authObjects: [
        { authObj: "F_BKPF_BUK", field: "BUKRS", values: "1000" },
        { authObj: "F_BKPF_GSB", field: "GSBER", values: "0001,0002" },
      ]},
      { role: "Z_FI_AP_CLERK", authObjects: [
        { authObj: "F_LFA1_BUK", field: "BUKRS", values: "1000" },
      ]},
    ],
  },
  {
    id: "2", firstName: "Rohan", lastName: "Mehta", sapId: "SAP00102", emailId: "rohan.mehta@corp.com", user: "ROHAN_M",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-07", inferredLicense: "Professional", fueValue: 0.85,
    roles: [
      { role: "Z_MM_PURCHASER", authObjects: [
        { authObj: "M_BEST_EKO", field: "EKORG", values: "1000,1001" },
        { authObj: "M_BEST_MEI", field: "WERKS", values: "1000,1100" },
      ]},
      { role: "Z_MM_INVENTORY", authObjects: [
        { authObj: "M_MSEG_BWA", field: "BWART", values: "101,102" },
      ]},
    ],
  },
  {
    id: "3", firstName: "Priya", lastName: "Nair", sapId: "SAP00103", emailId: "priya.nair@corp.com", user: "PRIYA_N",
    licenseType: "Limited", isUsed: false, lastLogin: "2026-01-15", inferredLicense: "Limited", fueValue: 0.10,
    roles: [
      { role: "Z_SD_SALES", authObjects: [
        { authObj: "V_VBAK_AAT", field: "AUART", values: "OR,ZOR" },
        { authObj: "V_VBAK_VKO", field: "VKORG", values: "1000" },
      ]},
    ],
  },
  {
    id: "4", firstName: "Vikram", lastName: "Singh", sapId: "SAP00104", emailId: "vikram.singh@corp.com", user: "VIKRAM_S",
    licenseType: "Developer", isUsed: true, lastLogin: "2026-04-09", inferredLicense: "Developer", fueValue: 1.0,
    roles: [
      { role: "Z_BASIS_ADMIN", authObjects: [
        { authObj: "S_ADMI_FCD", field: "ACTVT", values: "*" },
        { authObj: "S_TCODE", field: "TCD", values: "SE09,SE10,SE38,SE80" },
      ]},
      { role: "Z_BASIS_SECURITY", authObjects: [
        { authObj: "S_USR_GRP", field: "CLASS", values: "SUPER" },
        { authObj: "S_USER_AGR", field: "ACTVT", values: "01,02,03" },
      ]},
      { role: "Z_BASIS_TRANSPORT", authObjects: [
        { authObj: "S_TCODE", field: "TCD", values: "STMS,SE01" },
      ]},
    ],
  },
  {
    id: "5", firstName: "Deepika", lastName: "Pillai", sapId: "SAP00105", emailId: "deepika.pillai@corp.com", user: "DEEPIKA_P",
    licenseType: "Limited", isUsed: false, lastLogin: "2025-12-10", inferredLicense: "Test", fueValue: 0.04,
    roles: [
      { role: "Z_HR_PAYROLL", authObjects: [
        { authObj: "P_ORGIN", field: "VDSK1", values: "HR01" },
      ]},
      { role: "Z_HR_TIME", authObjects: [
        { authObj: "P_PCR", field: "ACTVT", values: "02" },
      ]},
    ],
  },
  {
    id: "6", firstName: "Arjun", lastName: "Reddy", sapId: "SAP00106", emailId: "arjun.reddy@corp.com", user: "ARJUN_R",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-08", inferredLicense: "Professional", fueValue: 0.92,
    roles: [
      { role: "Z_CO_CONTROLLER", authObjects: [
        { authObj: "K_CCA", field: "KOKRS", values: "CO01" },
        { authObj: "K_CCA_BUK", field: "BUKRS", values: "1000" },
      ]},
      { role: "Z_CO_PA_ANALYST", authObjects: [
        { authObj: "K_CCA_BUK", field: "BUKRS", values: "1000" },
      ]},
    ],
  },
  {
    id: "7", firstName: "Sneha", lastName: "Iyer", sapId: "SAP00107", emailId: "sneha.iyer@corp.com", user: "SNEHA_I",
    licenseType: "Limited", isUsed: false, lastLogin: "2026-02-20", inferredLicense: "Limited", fueValue: 0.15,
    roles: [
      { role: "Z_PM_PLANNER", authObjects: [
        { authObj: "I_IPAK", field: "ACTVT", values: "01,02" },
      ]},
    ],
  },
  {
    id: "8", firstName: "Rahul", lastName: "Gupta", sapId: "SAP00108", emailId: "rahul.gupta@corp.com", user: "RAHUL_G",
    licenseType: "Test", isUsed: false, lastLogin: "2025-11-05", inferredLicense: "Test", fueValue: 0.01,
    roles: [
      { role: "Z_QM_INSPECTOR", authObjects: [
        { authObj: "Q_BAST", field: "ACTVT", values: "01" },
      ]},
    ],
  },
  {
    id: "9", firstName: "Kavya", lastName: "Krishnan", sapId: "SAP00109", emailId: "kavya.krishnan@corp.com", user: "KAVYA_K",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-06", inferredLicense: "Professional", fueValue: 0.78,
    roles: [
      { role: "Z_FI_AP_CLERK", authObjects: [
        { authObj: "F_LFA1_BUK", field: "BUKRS", values: "1000" },
        { authObj: "F_BKPF_KOA", field: "KOART", values: "D,K" },
      ]},
      { role: "Z_FI_BANK", authObjects: [
        { authObj: "F_BNKA_BUK", field: "BUKRS", values: "1000" },
      ]},
    ],
  },
  {
    id: "10", firstName: "Amit", lastName: "Joshi", sapId: "SAP00110", emailId: "amit.joshi@corp.com", user: "AMIT_J",
    licenseType: "Limited", isUsed: true, lastLogin: "2026-04-03", inferredLicense: "Limited", fueValue: 0.35,
    roles: [
      { role: "Z_SD_INVOICER", authObjects: [
        { authObj: "V_VBRK_FKA", field: "FKART", values: "F1,F2" },
      ]},
    ],
  },
  {
    id: "11", firstName: "Nisha", lastName: "Patel", sapId: "SAP00111", emailId: "nisha.patel@corp.com", user: "NISHA_P",
    licenseType: "Professional", isUsed: false, lastLogin: "2026-01-28", inferredLicense: "Limited", fueValue: 0.08,
    roles: [
      { role: "Z_MM_INVENTORY", authObjects: [
        { authObj: "M_MSEG_BWA", field: "BWART", values: "101,102" },
      ]},
      { role: "Z_MM_GR_PROC", authObjects: [
        { authObj: "M_MSEG_WMB", field: "LGORT", values: "0001" },
      ]},
    ],
  },
  {
    id: "12", firstName: "Karan", lastName: "Malhotra", sapId: "SAP00112", emailId: "karan.malhotra@corp.com", user: "KARAN_M",
    licenseType: "Developer", isUsed: true, lastLogin: "2026-04-09", inferredLicense: "Developer", fueValue: 0.95,
    roles: [
      { role: "Z_BASIS_TRANSPORT", authObjects: [
        { authObj: "S_TCODE", field: "TCD", values: "SE09,SE10" },
      ]},
      { role: "Z_BASIS_ADMIN", authObjects: [
        { authObj: "S_ADMI_FCD", field: "ACTVT", values: "03" },
      ]},
    ],
  },
  {
    id: "13", firstName: "Pooja", lastName: "Verma", sapId: "SAP00113", emailId: "pooja.verma@corp.com", user: "POOJA_V",
    licenseType: "Limited", isUsed: false, lastLogin: "2026-02-14", inferredLicense: "Test", fueValue: 0.03,
    roles: [
      { role: "Z_FI_ASSET", authObjects: [
        { authObj: "A_D_ANLKL", field: "ANLKL", values: "1000-1999" },
      ]},
    ],
  },
  {
    id: "14", firstName: "Suresh", lastName: "Babu", sapId: "SAP00114", emailId: "suresh.babu@corp.com", user: "SURESH_B",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-05", inferredLicense: "Professional", fueValue: 0.88,
    roles: [
      { role: "Z_PP_PLANNER", authObjects: [
        { authObj: "C_AFFE_BUK", field: "BUKRS", values: "1000,2000" },
        { authObj: "C_AFFE_BST", field: "BSTYP", values: "F" },
      ]},
      { role: "Z_PP_MRP", authObjects: [
        { authObj: "C_AFFE_BST", field: "BSTYP", values: "F" },
      ]},
    ],
  },
  {
    id: "15", firstName: "Meera", lastName: "Menon", sapId: "SAP00115", emailId: "meera.menon@corp.com", user: "MEERA_M",
    licenseType: "Limited", isUsed: false, lastLogin: "2025-10-20", inferredLicense: "Test", fueValue: 0.02,
    roles: [
      { role: "Z_HR_OM", authObjects: [
        { authObj: "P_ORGIN_PD", field: "POBJID", values: "O 50000001" },
      ]},
    ],
  },
  {
    id: "16", firstName: "Aditya", lastName: "Chopra", sapId: "SAP00116", emailId: "aditya.chopra@corp.com", user: "ADITYA_C",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-07", inferredLicense: "Professional", fueValue: 0.72,
    roles: [
      { role: "Z_SD_CREDIT", authObjects: [
        { authObj: "F_KNA1_GRP", field: "KTOKD", values: "Z001" },
      ]},
      { role: "Z_SD_ORDER_MGMT", authObjects: [
        { authObj: "V_VBAK_VKO", field: "VKORG", values: "1000" },
        { authObj: "V_VBAK_AAT", field: "AUART", values: "OR,ZOR,TA" },
      ]},
    ],
  },
  {
    id: "17", firstName: "Lakshmi", lastName: "Rajan", sapId: "SAP00117", emailId: "lakshmi.rajan@corp.com", user: "LAKSHMI_R",
    licenseType: "Limited", isUsed: false, lastLogin: "2026-03-01", inferredLicense: "Limited", fueValue: 0.12,
    roles: [
      { role: "Z_FI_GR_ACCOUNTANT", authObjects: [
        { authObj: "F_BKPF_GSB", field: "GSBER", values: "0001,0002" },
      ]},
    ],
  },
  {
    id: "18", firstName: "Rajesh", lastName: "Kumar", sapId: "SAP00118", emailId: "rajesh.kumar@corp.com", user: "RAJESH_K",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-08", inferredLicense: "Professional", fueValue: 0.90,
    roles: [
      { role: "Z_MM_GR_PROC", authObjects: [
        { authObj: "M_MSEG_WMB", field: "LGORT", values: "0001" },
      ]},
      { role: "Z_MM_PURCHASER", authObjects: [
        { authObj: "M_BEST_EKO", field: "EKORG", values: "1000" },
      ]},
      { role: "Z_MM_VALUATION", authObjects: [
        { authObj: "M_MSEG_BWA", field: "BWART", values: "201,202" },
      ]},
    ],
  },
  {
    id: "19", firstName: "Sunita", lastName: "Desai", sapId: "SAP00119", emailId: "sunita.desai@corp.com", user: "SUNITA_D",
    licenseType: "Test", isUsed: false, lastLogin: "2025-09-12", inferredLicense: "Test", fueValue: 0.01,
    roles: [
      { role: "Z_CO_PA_ANALYST", authObjects: [
        { authObj: "K_CCA_BUK", field: "BUKRS", values: "1000" },
      ]},
    ],
  },
  {
    id: "20", firstName: "Gaurav", lastName: "Tiwari", sapId: "SAP00120", emailId: "gaurav.tiwari@corp.com", user: "GAURAV_T",
    licenseType: "Professional", isUsed: true, lastLogin: "2026-04-09", inferredLicense: "Professional", fueValue: 0.96,
    roles: [
      { role: "Z_SD_ORDER_MGMT", authObjects: [
        { authObj: "V_VBAK_VKO", field: "VKORG", values: "1000" },
      ]},
      { role: "Z_SD_DELIVERY", authObjects: [
        { authObj: "V_LIKP_VST", field: "VSTEL", values: "1000" },
      ]},
      { role: "Z_SD_SHIPPING", authObjects: [
        { authObj: "V_LIKP_VST", field: "VSTEL", values: "1000,1001" },
      ]},
    ],
  },
];

/* ── Flatten for table display ─────────────────────────────────── */
export function flattenUsers(data: UserRecord[]): FlatRow[] {
  const rows: FlatRow[] = [];
  for (const u of data) {
    for (const r of u.roles) {
      for (const a of r.authObjects) {
        rows.push({
          userId: u.id,
          firstName: u.firstName,
          lastName: u.lastName,
          sapId: u.sapId,
          emailId: u.emailId,
          user: u.user,
          role: r.role,
          authObj: a.authObj,
          field: a.field,
          values: a.values,
          licenseType: u.licenseType,
          isUsed: u.isUsed,
        });
      }
    }
  }
  return rows;
}

/* ── KPI derivation ────────────────────────────────────────────── */
export const kpiData = {
  totalUsers: users.length,
  activeLicenses: users.filter((r) => r.isUsed).length,
  unusedLicenses: users.filter((r) => !r.isUsed).length,
  potentialSavings:
    users.filter((r) => !r.isUsed && r.licenseType === "Professional").length * 2400 +
    users.filter((r) => !r.isUsed && r.licenseType === "Limited").length * 1200,
};
