import { useState, useMemo, type Dispatch, type SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getExpandedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type ExpandedState,
  type VisibilityState,
  type Row,
} from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { type UserRecord } from "@/data/licenseData";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  ChevronRight as ChevronRightIcon,
  Search,
  X,
  ExternalLink,
  Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Tree node ───────────────────────────────────────────────── */
interface TreeNode {
  _type: "user" | "role" | "auth";
  userId?: string;
  firstName?: string;
  lastName?: string;
  sapId?: string;
  emailId?: string;
  user?: string;
  licenseType?: string;
  isUsed?: boolean;
  totalRoles?: number;
  totalAuthObjs?: number;
  roleName?: string;
  roleAuthCount?: number;
  authObj?: string;
  field?: string;
  values?: string;
  subRows?: TreeNode[];
}

function setUserBranchExpanded(
  row: Row<TreeNode>,
  setExpanded: Dispatch<SetStateAction<ExpandedState>>,
  shouldExpand: boolean
) {
  setExpanded((prev) => {
    if (prev === true) {
      return shouldExpand ? true : {};
    }

    const next: Record<string, boolean> = { ...prev };

    if (shouldExpand) {
      next[row.id] = true;
      row.subRows.forEach((subRow) => {
        next[subRow.id] = true;
      });
    } else {
      delete next[row.id];
      row.subRows.forEach((subRow) => {
        delete next[subRow.id];
      });
    }

    return next;
  });
}

function buildTree(users: UserRecord[]): TreeNode[] {
  return users.map((u) => ({
    _type: "user" as const,
    userId: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    sapId: u.sapId,
    emailId: u.emailId,
    user: u.user,
    licenseType: u.licenseType,
    isUsed: u.isUsed,
    totalRoles: u.roles.length,
    totalAuthObjs: u.roles.reduce((a, r) => a + r.authObjects.length, 0),
    subRows: u.roles.map((r) => ({
      _type: "role" as const,
      licenseType: u.licenseType,
      isUsed: u.isUsed,
      roleName: r.role,
      roleAuthCount: r.authObjects.length,
      subRows: r.authObjects.map((ao) => ({
        _type: "auth" as const,
        authObj: ao.authObj,
        field: ao.field,
        values: ao.values,
        licenseType: u.licenseType,
        isUsed: u.isUsed,
        userId: u.id,
      })),
    })),
  }));
}

function SortIcon({ isSorted }: { isSorted: false | "asc" | "desc" }) {
  if (isSorted === "asc") return <ArrowUp size={12} className="text-primary" />;
  if (isSorted === "desc") return <ArrowDown size={12} className="text-primary" />;
  return <ArrowUpDown size={12} className="text-muted-foreground/40" />;
}

interface LicenseTableProps {
  data: UserRecord[];
}

const columnLabels: Record<string, string> = {
  firstName: "First Name",
  lastName: "Last Name",
  sapId: "SAP ID",
  emailId: "Email",
  role: "Role",
  authObj: "Auth Object",
  field: "Field",
  values: "Values",
  licenseType: "License",
  isUsed: "Status",
  actions: "Actions",
};

const exportColumnIds = [
  "firstName",
  "lastName",
  "sapId",
  "emailId",
  "role",
  "authObj",
  "field",
  "values",
  "licenseType",
  "isUsed",
] as const;

type ExportColumnId = (typeof exportColumnIds)[number];
type ExportRow = Partial<Record<ExportColumnId, string>>;

const exportColumnWidths: Record<ExportColumnId, number> = {
  firstName: 14,
  lastName: 14,
  sapId: 14,
  emailId: 30,
  role: 24,
  authObj: 18,
  field: 14,
  values: 18,
  licenseType: 14,
  isUsed: 10,
};

function isExportColumnId(columnId: string): columnId is ExportColumnId {
  return exportColumnIds.includes(columnId as ExportColumnId);
}

function getExportValue(
  columnId: ExportColumnId,
  userNode: TreeNode,
  roleNode: TreeNode,
  authNode: TreeNode
): string {
  switch (columnId) {
    case "firstName":
      return userNode.firstName ?? "";
    case "lastName":
      return userNode.lastName ?? "";
    case "sapId":
      return userNode.sapId ?? "";
    case "emailId":
      return userNode.emailId ?? "";
    case "role":
      return roleNode.roleName ?? "";
    case "authObj":
      return authNode.authObj ?? "";
    case "field":
      return authNode.field ?? "";
    case "values":
      return authNode.values ?? "";
    case "licenseType":
      return userNode.licenseType ?? "";
    case "isUsed":
      return userNode.isUsed ? "Used" : "Unused";
  }
}

function buildExportRows(rows: Row<TreeNode>[], visibleColumnIds: ExportColumnId[]): ExportRow[] {
  return rows.flatMap((row) => {
    const userNode = row.original;

    if (userNode._type !== "user") {
      return [];
    }

    return (userNode.subRows ?? []).flatMap((roleNode) => {
      if (roleNode._type !== "role") {
        return [];
      }

      return (roleNode.subRows ?? []).flatMap((authNode) => {
        if (authNode._type !== "auth") {
          return [];
        }

        const exportRow = visibleColumnIds.reduce<ExportRow>((result, columnId) => {
          result[columnId] = getExportValue(columnId, userNode, roleNode, authNode);
          return result;
        }, {});

        return [exportRow];
      });
    });
  });
}

export default function LicenseTable({ data }: LicenseTableProps) {
  const navigate = useNavigate();
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const treeData = useMemo(() => buildTree(data), [data]);

  const columns = useMemo<ColumnDef<TreeNode>[]>(
    () => [
      /* ── Expand + Name ─────────────────────────────────────── */
      {
        id: "firstName",
        enableHiding: false,
        header: ({ column }) => (
          <button className="flex items-center gap-1.5 hover:text-foreground transition-colors" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            First Name <SortIcon isSorted={column.getIsSorted()} />
          </button>
        ),
        accessorFn: (row) => row.firstName ?? "",
        cell: ({ row }) => {
          const node = row.original;
          if (node._type !== "user") return null;
          const canExpand = row.getCanExpand();
          return (
            <div className="flex items-center gap-2">
              {canExpand && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setUserBranchExpanded(row, setExpanded, !row.getIsExpanded());
                  }}
                  className="flex items-center justify-center w-5 h-5 rounded hover:bg-secondary transition-colors shrink-0"
                >
                  {row.getIsExpanded()
                    ? <ChevronDown size={14} className="text-primary" />
                    : <ChevronRightIcon size={14} className="text-muted-foreground" />
                  }
                </button>
              )}
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 shrink-0">
                <span className="text-[10px] font-bold text-primary">{node.firstName?.[0]}{node.lastName?.[0]}</span>
              </div>
              <span className="font-medium text-foreground">{node.firstName}</span>
            </div>
          );
        },
      },

      {
        id: "lastName",
        header: ({ column }) => (
          <button className="flex items-center gap-1.5 hover:text-foreground transition-colors" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Last Name <SortIcon isSorted={column.getIsSorted()} />
          </button>
        ),
        accessorFn: (row) => row.lastName ?? "",
        cell: ({ row }) => {
          if (row.original._type !== "user") return null;
          return <span className="font-medium text-foreground">{row.original.lastName}</span>;
        },
      },

      /* ── SAP ID ────────────────────────────────────────────── */
      {
        id: "sapId",
        header: "SAP ID",
        accessorFn: (row) => row.sapId ?? "",
        cell: ({ row }) => {
          if (row.original._type !== "user") return null;
          return <span className="font-mono text-xs text-primary bg-primary/5 px-1.5 py-0.5 rounded">{row.original.sapId}</span>;
        },
      },

      /* ── Email ─────────────────────────────────────────────── */
      {
        id: "emailId",
        header: "Email",
        accessorFn: (row) => row.emailId ?? "",
        cell: ({ row }) => {
          if (row.original._type !== "user") return null;
          return <span className="text-xs text-muted-foreground">{row.original.emailId}</span>;
        },
      },

      /* ── Role ──────────────────────────────────────────────── */
      {
        id: "role",
        header: "Role",
        accessorFn: () => "",
        cell: ({ row }) => {
          const node = row.original;
          if (node._type === "user") {
            return <span className="text-xs text-muted-foreground">{node.totalRoles} role{(node.totalRoles ?? 0) > 1 ? "s" : ""}</span>;
          }
          if (node._type === "role") {
            const canExpand = row.getCanExpand();
            return (
              <div className="flex items-center gap-1.5">
                {canExpand ? (
                  <button
                    onClick={(e) => { e.stopPropagation(); row.toggleExpanded(); }}
                    className="flex items-center justify-center w-4 h-4 rounded hover:bg-black/5 transition-colors shrink-0"
                  >
                    {row.getIsExpanded() ? <ChevronDown size={13} className="text-primary" /> : <ChevronRightIcon size={13} className="text-muted-foreground" />}
                  </button>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0 ml-1.5" />
                )}
                <span className="text-[13px] font-medium text-foreground/85">{node.roleName}</span>
              </div>
            );
          }
          return null;
        },
      },

      /* ── Auth Object ───────────────────────────────────────── */
      {
        id: "authObj",
        header: "Auth Object",
        accessorFn: () => "",
        cell: ({ row }) => {
          const node = row.original;
          if (node._type === "user") {
            return <span className="text-xs text-muted-foreground">{node.totalAuthObjs} auth obj{(node.totalAuthObjs ?? 0) > 1 ? "s" : ""}</span>;
          }
          if (node._type === "auth") {
            return <span className="font-mono text-xs text-primary/70">{node.authObj}</span>;
          }
          return null;
        },
      },

      /* ── Field ─────────────────────────────────────────────── */
      {
        id: "field",
        header: "Field",
        accessorFn: () => "",
        cell: ({ row }) => {
          if (row.original._type !== "auth") return null;
          return <span className="font-mono text-xs text-foreground/60">{row.original.field}</span>;
        },
      },

      /* ── Values ────────────────────────────────────────────── */
      {
        id: "values",
        header: "Values",
        accessorFn: () => "",
        cell: ({ row }) => {
          if (row.original._type !== "auth") return null;
          return <span className="text-xs text-muted-foreground">{row.original.values}</span>;
        },
      },

      /* ── License ───────────────────────────────────────────── */
      {
        id: "licenseType",
        header: "License",
        accessorFn: (row) => row.licenseType ?? "",
        filterFn: "equalsString",
        cell: ({ row }) => {
          if (row.original._type !== "auth") return null;
          const val = row.original.licenseType!;
          return <Badge variant={val === "Professional" ? "default" : val === "Developer" ? "warning" : val === "Test" ? "muted" : "info"}>{val}</Badge>;
        },
      },

      /* ── Status ────────────────────────────────────────────── */
      {
        id: "isUsed",
        header: "Field Status",
        accessorFn: (row) => (row._type === "user" ? String(row.isUsed) : ""),
        filterFn: (row, _columnId, filterValue) => {
          if (filterValue === "" || row.original._type !== "user") return true;
          return String(row.original.isUsed) === filterValue;
        },
        cell: ({ row }) => {
          if (row.original._type !== "auth") return null;
          const used = row.original.isUsed!;
          return <Badge variant={used ? "success" : "destructive"}>{used ? "Used" : "Unused"}</Badge>;
        },
      },

      /* ── Actions ───────────────────────────────────────────── */
      {
        id: "actions",
        header: "",
        cell: ({ row }) => {
          if (row.original._type !== "user") return null;
          return (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(`/user/${row.original.userId}`); }}
              className="flex items-center gap-1 text-[11px] text-primary hover:text-primary/80 transition-colors font-medium"
            >
              View <ExternalLink size={11} />
            </button>
          );
        },
      },
    ],
    [navigate]
  );

  const globalFilterFn = useMemo(
    () =>
      (row: Row<TreeNode>, _columnId: string, filterValue: string): boolean => {
        if (row.original._type !== "user") return true;
        const q = filterValue.toLowerCase();
        const n = row.original;
        return (
          (n.firstName?.toLowerCase().includes(q) ?? false) ||
          (n.lastName?.toLowerCase().includes(q) ?? false) ||
          (n.sapId?.toLowerCase().includes(q) ?? false) ||
          (n.emailId?.toLowerCase().includes(q) ?? false)
        );
      },
    []
  );

  const table = useReactTable({
    data: treeData,
    columns,
    state: { globalFilter, sorting, columnFilters, expanded, columnVisibility },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onExpandedChange: setExpanded,
    onColumnVisibilityChange: setColumnVisibility,
    getSubRows: (row) => row.subRows,
    globalFilterFn,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 20 } },
    filterFromLeafRows: false,
    paginateExpandedRows: false,
  });

  const licenseFilter = (columnFilters.find((f) => f.id === "licenseType")?.value as string) ?? "";
  const usedFilter = (columnFilters.find((f) => f.id === "isUsed")?.value as string) ?? "";

  const setFilter = (id: string, value: string) => {
    setColumnFilters((prev) =>
      value === "" ? prev.filter((f) => f.id !== id) : [...prev.filter((f) => f.id !== id), { id, value }]
    );
  };

  const hasFilters = globalFilter || licenseFilter || usedFilter;
  const canExport = table.getFilteredRowModel().rows.length > 0;

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    const walk = (rows: Row<TreeNode>[]) => {
      for (const r of rows) {
        if (r.subRows.length > 0) { all[r.id] = true; walk(r.subRows); }
      }
    };
    walk(table.getRowModel().rows);
    setExpanded(all);
  };

  const collapseAll = () => setExpanded({});

  const exportToExcel = async () => {
    const visibleColumnIds = table
      .getVisibleLeafColumns()
      .map((column) => column.id)
      .filter(isExportColumnId);

    if (visibleColumnIds.length === 0) {
      return;
    }

    const exportRows = buildExportRows(table.getSortedRowModel().rows, visibleColumnIds);

    if (exportRows.length === 0) {
      return;
    }

    const ExcelJS = await import("exceljs");
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("License Data", {
      views: [{ state: "frozen", ySplit: 1 }],
    });

    worksheet.columns = visibleColumnIds.map((columnId) => ({
      header: columnLabels[columnId],
      key: columnId,
      width: exportColumnWidths[columnId],
    }));
    worksheet.addRows(exportRows);
    worksheet.getRow(1).font = { bold: true };

    const formattedDate = new Intl.DateTimeFormat("en-CA").format(new Date());
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `license-data-${formattedDate}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Search + Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input placeholder="Search name, SAP ID, email…" value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} className="pl-9" />
        </div>

        <Select value={licenseFilter} onChange={(e) => setFilter("licenseType", e.target.value)} className="w-40">
          <option value="">All Licenses</option>
          <option value="Professional">Professional</option>
          <option value="Limited">Limited</option>
          <option value="Developer">Developer</option>
          <option value="Test">Test</option>
        </Select>

        <Select value={usedFilter} onChange={(e) => setFilter("isUsed", e.target.value)} className="w-32">
          <option value="">All Status</option>
          <option value="true">Used</option>
          <option value="false">Unused</option>
        </Select>

        {hasFilters && (
          <button onClick={() => { setGlobalFilter(""); setColumnFilters([]); }} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <X size={12} /> Clear
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          
          <Button variant="outline" size="sm" className="h-7 gap-1.5 text-[11px]" onClick={() => { void exportToExcel(); }} disabled={!canExport}>
            <Download size={12} />
            Export Excel
          </Button>
          <Button variant="ghost" size="sm" className="text-[11px] h-7" onClick={expandAll}>Expand all</Button>
          <Button variant="ghost" size="sm" className="text-[11px] h-7" onClick={collapseAll}>Collapse all</Button>
          <span className="text-xs text-muted-foreground">{data.length} users</span>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id} className="border-b border-border bg-secondary/60">
                  {hg.headers.map((header) => (
                    <th key={header.id} className="px-3 py-2.5 text-left text-[11px] font-semibold text-muted-foreground tracking-wider whitespace-nowrap">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={table.getVisibleLeafColumns().length} className="text-center py-10 text-muted-foreground text-sm">No records found.</td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => {
                  const node = row.original;
                  const isUser = node._type === "user";
                  const isRole = node._type === "role";

                  return (
                    <tr
                      key={row.id}
                      onClick={() => {
                        const canExpand = row.getCanExpand();
                        if (!canExpand) return;

                        if (isUser) {
                          setUserBranchExpanded(row, setExpanded, !row.getIsExpanded());
                        } else {
                          // Role row independent click
                          row.toggleExpanded();
                        }
                      }}
                      className={cn(
                        "border-b border-border/50 transition-colors",
                        (isUser || (isRole && row.getCanExpand())) && "cursor-pointer",
                        isUser && "hover:bg-primary/[0.03] bg-white font-medium",
                        isRole && "hover:bg-muted/40 bg-muted/30",
                        !isUser && !isRole && "bg-muted/50"
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="px-3 py-2 whitespace-nowrap">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Page <span className="font-medium text-foreground">{table.getState().pagination.pageIndex + 1}</span> of <span className="font-medium text-foreground">{table.getPageCount()}</span>
        </span>

        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
            <ChevronsLeft size={13} />
          </Button>
          <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            <ChevronLeft size={13} />
          </Button>
          {Array.from({ length: Math.min(5, table.getPageCount()) }, (_, idx) => {
            const page = table.getState().pagination.pageIndex;
            const total = table.getPageCount();
            const start = Math.max(0, Math.min(page - 2, total - 5));
            const pageNum = start + idx;
            if (pageNum >= total) return null;
            return (
              <Button key={pageNum} variant={pageNum === page ? "default" : "outline"} size="icon" className="h-7 w-7 text-xs" onClick={() => table.setPageIndex(pageNum)}>
                {pageNum + 1}
              </Button>
            );
          })}
          <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            <ChevronRight size={13} />
          </Button>
          <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
            <ChevronsRight size={13} />
          </Button>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          Rows
          <Select value={String(table.getState().pagination.pageSize)} onChange={(e) => table.setPageSize(Number(e.target.value))} className="w-16 h-7 text-xs">
            {[10, 20, 50].map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </div>
      </div>
    </div>
  );
}
