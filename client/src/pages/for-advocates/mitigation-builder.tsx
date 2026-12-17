import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Copy,
  Check,
  Printer,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Download,
  Sparkles,
  Loader2,
  SquarePen,
} from "lucide-react";
import {
  Paragraph,
  TextRun,
  AlignmentType,
  Packer,
  BorderStyle,
  ShadingType,
  Table,
  TableRow,
  TableCell,
  WidthType,
} from "docx";
import { Link } from "wouter";
import { ScanFirstPageFrame } from "@/components/layout/scan-first-page-frame";
import "./mitigation-builder.css";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { TurnstileCaptcha, useCaptcha } from "@/components/captcha/turnstile";
import {
  consumePolishDailyUsage,
  POLISH_DAILY_LIMIT,
  POLISH_DAILY_USAGE_STORAGE_KEY,
  readPolishDailyUsage,
} from "@/lib/mitigation-polish-rate-limit";
import {
  createAiPolishedMitigationDraftDocument,
  createMitigationDraftDocument,
} from "@/lib/mitigation-docx";
import { validateDocxImageEntries } from "@/lib/docx-export-validation";

/* ─── Types ─── */

interface FormState {
  clientName: string;
  caseNumber: string;
  caseContext: string;
  // Community ties
  yearsInCommunity: string;
  familyNearby: string;
  communityInvolvement: string;
  // Housing
  housingStatus: string;
  housingDuration: string;
  dependentsAtHome: string;
  // Employment
  employmentStatus: string;
  employer: string;
  employmentDuration: string;
  employerNote: string;
  // Treatment
  mentalHealthTreatment: string;
  substanceTreatment: string;
  treatmentDocumentation: string;
  // Family responsibilities
  caregiverStatus: string;
  numberOfDependents: string;
  providerStatus: string;
  familyContext: string;
  // Character references
  references: string;
  // Additional context
  additionalContext: string;
}

const EMPTY: FormState = {
  clientName: "",
  caseNumber: "",
  caseContext: "",
  yearsInCommunity: "",
  familyNearby: "",
  communityInvolvement: "",
  housingStatus: "",
  housingDuration: "",
  dependentsAtHome: "",
  employmentStatus: "",
  employer: "",
  employmentDuration: "",
  employerNote: "",
  mentalHealthTreatment: "",
  substanceTreatment: "",
  treatmentDocumentation: "",
  caregiverStatus: "",
  numberOfDependents: "",
  providerStatus: "",
  familyContext: "",
  references: "",
  additionalContext: "",
};

/* ─── Output generator ─── */

function generateOutput(f: FormState): string {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const lines: string[] = [];

  lines.push("MITIGATION SUMMARY — DRAFT");
  lines.push("Review every line before use. Do not file without attorney verification.");
  lines.push(`Prepared: ${today}`);
  if (f.clientName) lines.push(`Client: ${f.clientName}`);
  if (f.caseNumber) lines.push(`Case No.: ${f.caseNumber}`);
  if (f.caseContext) lines.push(`Context: ${f.caseContext}`);
  lines.push("");

  // Community ties
  const hasCommunity = f.yearsInCommunity || f.familyNearby || f.communityInvolvement;
  if (hasCommunity) {
    lines.push("COMMUNITY TIES");
    lines.push("─".repeat(40));
    if (f.yearsInCommunity) lines.push(`• Time in community: ${f.yearsInCommunity}`);
    if (f.familyNearby) lines.push(`• Family in area: ${f.familyNearby}`);
    if (f.communityInvolvement) lines.push(`• Community involvement: ${f.communityInvolvement}`);
    lines.push("");
  }

  // Housing
  const hasHousing = f.housingStatus || f.housingDuration || f.dependentsAtHome;
  if (hasHousing) {
    lines.push("HOUSING STABILITY");
    lines.push("─".repeat(40));
    if (f.housingStatus) lines.push(`• Current status: ${f.housingStatus}`);
    if (f.housingDuration) lines.push(`• Duration at current address: ${f.housingDuration}`);
    if (f.dependentsAtHome) lines.push(`• Dependents at home: ${f.dependentsAtHome}`);
    lines.push("");
  }

  // Employment
  const hasEmployment = f.employmentStatus || f.employer || f.employmentDuration || f.employerNote;
  if (hasEmployment) {
    lines.push("EMPLOYMENT");
    lines.push("─".repeat(40));
    if (f.employmentStatus) lines.push(`• Employment status: ${f.employmentStatus}`);
    if (f.employer) lines.push(`• Employer: ${f.employer}`);
    if (f.employmentDuration) lines.push(`• Duration: ${f.employmentDuration}`);
    if (f.employerNote) lines.push(`• Employer note: ${f.employerNote}`);
    lines.push("");
  }

  // Treatment
  const hasTreatment = f.mentalHealthTreatment || f.substanceTreatment || f.treatmentDocumentation;
  if (hasTreatment) {
    lines.push("TREATMENT PARTICIPATION");
    lines.push("─".repeat(40));
    if (f.mentalHealthTreatment) lines.push(`• Mental health: ${f.mentalHealthTreatment}`);
    if (f.substanceTreatment) lines.push(`• Substance use: ${f.substanceTreatment}`);
    if (f.treatmentDocumentation) lines.push(`• Documentation: ${f.treatmentDocumentation}`);
    lines.push("");
  }

  // Family
  const hasFamily = f.caregiverStatus || f.numberOfDependents || f.providerStatus || f.familyContext;
  if (hasFamily) {
    lines.push("FAMILY RESPONSIBILITIES");
    lines.push("─".repeat(40));
    if (f.caregiverStatus) lines.push(`• Primary caregiver: ${f.caregiverStatus}`);
    if (f.numberOfDependents) lines.push(`• Number of dependents: ${f.numberOfDependents}`);
    if (f.providerStatus) lines.push(`• Financial provider: ${f.providerStatus}`);
    if (f.familyContext) lines.push(`• Additional context: ${f.familyContext}`);
    lines.push("");
  }

  // References
  if (f.references) {
    lines.push("CHARACTER REFERENCES");
    lines.push("─".repeat(40));
    lines.push(f.references);
    lines.push("");
  }

  // Additional context
  if (f.additionalContext) {
    lines.push("ADDITIONAL CONTEXT");
    lines.push("─".repeat(40));
    lines.push(f.additionalContext);
    lines.push("");
  }

  if (lines.length <= 6) return "";

  lines.push("─".repeat(40));
  lines.push("This summary contains only information provided by the advocate.");
  lines.push("Verify every claim independently before including in any court filing.");

  return lines.join("\n");
}

/* ─── Field components ─── */

function Label({
  children,
  hint,
  htmlFor,
}: {
  children: React.ReactNode;
  hint?: string;
  htmlFor?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block">
      <span className="text-sm font-medium text-foreground">{children}</span>
      {hint && <span className="text-xs text-muted-foreground ml-2">{hint}</span>}
    </label>
  );
}

function Input({
  id,
  value,
  onChange,
  placeholder,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      id={id}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full min-h-[44px] rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
    />
  );
}

function Textarea({
  id,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full min-h-[44px] rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
    />
  );
}

function Select({
  id,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full min-h-[44px] rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <option value="">{placeholder ?? "Select…"}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

/* ─── Collapsible domain section ─── */

function Domain({
  title,
  filled,
  children,
  defaultOpen = false,
}: {
  title: string;
  filled: number;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="mitigation-domain">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="mitigation-toggle"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
          <span className="font-semibold text-sm text-foreground">{title}</span>
          {filled > 0 && (
            <span className="text-xs text-muted-foreground">
              {filled} {filled === 1 ? "field" : "fields"} filled
            </span>
          )}
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        )}
      </button>
       {open && <div className="mitigation-fields">{children}</div>}
    </div>
  );
}

/* ─── Docx builder (client-side, nothing sent to server) ─── */

// Word repeats the default header on every page. The anchored SVG is kept
// behind document text so the watermark behaves like the browser print view.
// A raster fallback is supplied because docx requires one for SVG images.
// It uses the same full-page, diagonal treatment for Word versions that do
// not render the SVG alternative.

function buildDocxParagraphs(output: string, form: FormState): (Paragraph | Table)[] {
  const nodes: (Paragraph | Table)[] = [];

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // ── Header block: centred title + bottom rule ──────────────────────────────
  nodes.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 140 },
      border: { bottom: { color: "111111", size: 12, style: BorderStyle.SINGLE } },
      children: [
        new TextRun({ text: "Sentencing Mitigation Memorandum", bold: true, size: 32, font: "Times New Roman" }),
      ],
    })
  );

  // Metadata rows (bold label + plain value)
  const addMeta = (label: string, value: string) => {
    nodes.push(
      new Paragraph({
        spacing: { after: 40 },
        wordWrap: true,
        children: [
          new TextRun({ text: `${label}  `, bold: true, size: 22, font: "Times New Roman" }),
          new TextRun({ text: value, size: 22, font: "Times New Roman" }),
        ],
      })
    );
  };
  addMeta("Prepared:", today);
  if (form.clientName) addMeta("Client:", form.clientName);
  if (form.caseNumber) addMeta("Case No.:", form.caseNumber);
  if (form.caseContext) addMeta("Context:", form.caseContext);

  // Rule after metadata
  nodes.push(
    new Paragraph({
      spacing: { before: 100, after: 180 },
      border: { bottom: { color: "111111", size: 8, style: BorderStyle.SINGLE } },
      children: [],
    })
  );

  // ── DRAFT callout: shaded table cell with amber border ────────────────────
  nodes.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              shading: { fill: "FEF9C3", type: ShadingType.CLEAR, color: "auto" },
              borders: {
                top:    { style: BorderStyle.SINGLE, size: 6,  color: "CA8A04" },
                bottom: { style: BorderStyle.SINGLE, size: 6,  color: "CA8A04" },
                left:   { style: BorderStyle.THICK,  size: 24, color: "B45309" },
                right:  { style: BorderStyle.SINGLE, size: 6,  color: "CA8A04" },
              },
              margins: { top: 80, bottom: 80, left: 140, right: 140 },
              children: [
                new Paragraph({
                  spacing: { after: 40 },
                  children: [
                    new TextRun({
                      text: "DRAFT — Review before use",
                      bold: true,
                      size: 20,
                      font: "Arial",
                      color: "92400E",
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { after: 0 },
                  children: [
                    new TextRun({
                      text: "Review every line before use. Do not file without attorney verification.",
                      italics: true,
                      size: 18,
                      font: "Arial",
                      color: "78350F",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );

  // Spacer after callout
  nodes.push(new Paragraph({ spacing: { after: 200 }, children: [] }));

  // ── Body content ───────────────────────────────────────────────────────────
  const KNOWN_HEADERS = [
    "COMMUNITY TIES", "HOUSING STABILITY", "EMPLOYMENT",
    "TREATMENT PARTICIPATION", "FAMILY RESPONSIBILITIES",
    "CHARACTER REFERENCES", "ADDITIONAL CONTEXT",
  ];

  for (const rawLine of output.split("\n")) {
    const trimmed = rawLine.trim();

    // Skip dividers, title, metadata, and draft warning (already in header/callout)
    if (/^─+$/.test(trimmed)) continue;
    if (trimmed === "MITIGATION SUMMARY — DRAFT") continue;
    if (trimmed.startsWith("Review every line")) continue;
    if (
      trimmed.startsWith("Prepared:") ||
      trimmed.startsWith("Client:") ||
      trimmed.startsWith("Case No.:") ||
      trimmed.startsWith("Context:")
    ) continue;

    // Section headers — bold, with bottom border
    if (KNOWN_HEADERS.includes(trimmed)) {
      nodes.push(
        new Paragraph({
          spacing: { before: 280, after: 80 },
          border: { bottom: { color: "444444", size: 6, style: BorderStyle.SINGLE } },
          children: [new TextRun({ text: trimmed, bold: true, size: 22, font: "Times New Roman" })],
        })
      );
      continue;
    }

    // Bullet items
    if (trimmed.startsWith("• ")) {
      nodes.push(
        new Paragraph({
          indent: { left: 360 },
          spacing: { after: 60 },
          children: [new TextRun({ text: trimmed, size: 22, font: "Times New Roman" })],
        })
      );
      continue;
    }

    // Footer verification lines — italic, with top border
    if (trimmed.startsWith("Verify every claim") || trimmed.startsWith("This summary contains")) {
      nodes.push(
        new Paragraph({
          spacing: { before: 240, after: 60 },
          border: { top: { color: "CCCCCC", size: 6, style: BorderStyle.SINGLE } },
          children: [
            new TextRun({ text: trimmed, italics: true, size: 18, font: "Times New Roman", color: "555555" }),
          ],
        })
      );
      continue;
    }

    // Blank line
    if (trimmed === "") {
      nodes.push(new Paragraph({ children: [] }));
      continue;
    }

    // Free-form text (references, additional context)
    nodes.push(
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: trimmed, size: 22, font: "Times New Roman" })],
      })
    );
  }

  return nodes;
}

/* ─── Docx builder for polished (free-form narrative) draft ─── */

function buildPolishDocxParagraphs(editedText: string, form: FormState): (Paragraph | Table)[] {
  const nodes: (Paragraph | Table)[] = [];

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // ── Header block: centred title + bottom rule ──────────────────────────────
  nodes.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 140 },
      border: { bottom: { color: "111111", size: 12, style: BorderStyle.SINGLE } },
      children: [
        new TextRun({ text: "Sentencing Mitigation Memorandum", bold: true, size: 32, font: "Times New Roman" }),
      ],
    })
  );

  // Metadata rows (bold label + plain value)
  const addMeta = (label: string, value: string) => {
    nodes.push(
      new Paragraph({
        spacing: { after: 40 },
        wordWrap: true,
        children: [
          new TextRun({ text: `${label}  `, bold: true, size: 22, font: "Times New Roman" }),
          new TextRun({ text: value, size: 22, font: "Times New Roman" }),
        ],
      })
    );
  };
  addMeta("Prepared:", today);
  if (form.clientName) addMeta("Client:", form.clientName);
  if (form.caseNumber) addMeta("Case No.:", form.caseNumber);
  if (form.caseContext) addMeta("Context:", form.caseContext);

  // Rule after metadata
  nodes.push(
    new Paragraph({
      spacing: { before: 100, after: 180 },
      border: { bottom: { color: "111111", size: 8, style: BorderStyle.SINGLE } },
      children: [],
    })
  );

  // ── DRAFT callout: shaded table cell with amber border ────────────────────
  nodes.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              shading: { fill: "FEF9C3", type: ShadingType.CLEAR, color: "auto" },
              borders: {
                top:    { style: BorderStyle.SINGLE, size: 6,  color: "CA8A04" },
                bottom: { style: BorderStyle.SINGLE, size: 6,  color: "CA8A04" },
                left:   { style: BorderStyle.THICK,  size: 24, color: "B45309" },
                right:  { style: BorderStyle.SINGLE, size: 6,  color: "CA8A04" },
              },
              margins: { top: 80, bottom: 80, left: 140, right: 140 },
              children: [
                new Paragraph({
                  spacing: { after: 40 },
                  children: [
                    new TextRun({
                      text: "AI-POLISHED DRAFT: NOT FOR FILING WITHOUT ATTORNEY REVIEW",
                      bold: true,
                      size: 20,
                      font: "Arial",
                      color: "92400E",
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { after: 0 },
                  children: [
                    new TextRun({
                      text: "AI-generated. You must edit and verify every claim before use. Do not file without attorney review.",
                      italics: true,
                      size: 18,
                      font: "Arial",
                      color: "78350F",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );

  // Spacer after callout
  nodes.push(new Paragraph({ spacing: { after: 200 }, children: [] }));

  // ── Body: render free-form narrative paragraphs ───────────────────────────
  // Skip header lines that are already rendered above
  const skipPrefixes = [
    "AI-POLISHED DRAFT",
    "Prepared:",
    "Client:",
    "Case No.:",
    "Context:",
  ];

  for (const rawLine of editedText.split("\n")) {
    const trimmed = rawLine.trim();

    // Skip header metadata lines
    if (skipPrefixes.some((p) => trimmed.startsWith(p))) continue;

    // Blank line — spacer
    if (trimmed === "") {
      nodes.push(new Paragraph({ spacing: { after: 80 }, children: [] }));
      continue;
    }

    // Free-form narrative paragraph
    nodes.push(
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: trimmed, size: 22, font: "Times New Roman" })],
      })
    );
  }

  return nodes;
}

function escHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ─── Polish with AI panel ─── */

const POLISH_COOLDOWN_MS = 30_000;
const POLISH_COOLDOWN_STORAGE_KEY = "opendefender:mitigation-polish-cooldown";

interface PersistedPolishCooldown {
  endsAt: number;
  filledFieldCount: number;
}

function readActivePolishCooldown(filledFieldCount: number): number | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(POLISH_COOLDOWN_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PersistedPolishCooldown>;
    if (
      typeof parsed.endsAt !== "number" ||
      !Number.isFinite(parsed.endsAt) ||
      !Number.isInteger(parsed.filledFieldCount) ||
      parsed.filledFieldCount !== filledFieldCount ||
      parsed.endsAt <= Date.now()
    ) {
      window.localStorage.removeItem(POLISH_COOLDOWN_STORAGE_KEY);
      return null;
    }

    return parsed.endsAt;
  } catch {
    return null;
  }
}

function persistPolishCooldown(endsAt: number, filledFieldCount: number) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      POLISH_COOLDOWN_STORAGE_KEY,
      JSON.stringify({ endsAt, filledFieldCount }),
    );
  } catch {
    // The in-memory cooldown remains authoritative if browser storage is unavailable.
  }
}

function clearPersistedPolishCooldown() {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(POLISH_COOLDOWN_STORAGE_KEY);
  } catch {
    // Ignore unavailable browser storage.
  }
}

type PolishState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; text: string }
  | { status: "error"; message: string };

function PolishPanel({ form }: { form: FormState }) {
  const [polish, setPolish] = useState<PolishState>({ status: "idle" });
  const [editedText, setEditedText] = useState("");
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [polishCopied, setPolishCopied] = useState(false);
  const [polishDocxLoading, setPolishDocxLoading] = useState(false);
  const { token: captchaToken, setToken: setCaptchaToken, isRequired: captchaRequired, reset: resetCaptcha } = useCaptcha();
  const [captchaAttempt, setCaptchaAttempt] = useState(0);
  const [polishDailyCount, setPolishDailyCount] = useState(() =>
    readPolishDailyUsage(
      typeof window === "undefined" ? null : window.localStorage,
    ).count,
  );
  const filledFieldCount = Object.values(form).filter((value) => value.trim() !== "").length;
  const initialCooldownEndsAt = readActivePolishCooldown(filledFieldCount);
  const [polishCooldown, setPolishCooldown] = useState(initialCooldownEndsAt !== null);
  const [polishCooldownSeconds, setPolishCooldownSeconds] = useState(() =>
    initialCooldownEndsAt === null
      ? 0
      : Math.ceil((initialCooldownEndsAt - Date.now()) / 1000),
  );
  const polishRequestInFlightRef = useRef(false);
  const polishCooldownRef = useRef(initialCooldownEndsAt !== null);
  const polishCooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousFilledFieldCountRef = useRef(filledFieldCount);

  const clearInMemoryPolishCooldown = () => {
    if (polishCooldownTimerRef.current) {
      clearTimeout(polishCooldownTimerRef.current);
      polishCooldownTimerRef.current = null;
    }
    polishCooldownRef.current = false;
    setPolishCooldown(false);
    setPolishCooldownSeconds(0);
  };

  const schedulePolishCooldown = (cooldownEndsAt: number) => {
    if (polishCooldownTimerRef.current) {
      clearTimeout(polishCooldownTimerRef.current);
    }

    const updateCooldown = () => {
      const remainingMs = Math.max(0, cooldownEndsAt - Date.now());
      if (remainingMs === 0) {
        clearPersistedPolishCooldown();
        clearInMemoryPolishCooldown();
        return;
      }

      setPolishCooldownSeconds(Math.ceil(remainingMs / 1000));
      polishCooldownTimerRef.current = setTimeout(updateCooldown, 1000);
    };

    polishCooldownRef.current = true;
    setPolishCooldown(true);
    setPolishCooldownSeconds(Math.ceil(Math.max(0, cooldownEndsAt - Date.now()) / 1000));
    polishCooldownTimerRef.current = setTimeout(updateCooldown, 1000);
  };

  useEffect(() => {
    return () => {
      if (polishCooldownTimerRef.current) {
        clearTimeout(polishCooldownTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (initialCooldownEndsAt === null) return;
    schedulePolishCooldown(initialCooldownEndsAt);
  }, []);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === POLISH_DAILY_USAGE_STORAGE_KEY) {
        setPolishDailyCount(
          readPolishDailyUsage(window.localStorage).count,
        );
        return;
      }

      if (event.key !== POLISH_COOLDOWN_STORAGE_KEY) return;

      if (!event.newValue) {
        clearInMemoryPolishCooldown();
        return;
      }

      try {
        const parsed = JSON.parse(event.newValue) as Partial<PersistedPolishCooldown>;
        if (
          typeof parsed.endsAt !== "number" ||
          !Number.isFinite(parsed.endsAt) ||
          !Number.isInteger(parsed.filledFieldCount) ||
          parsed.filledFieldCount !== filledFieldCount ||
          parsed.endsAt <= Date.now()
        ) {
          clearInMemoryPolishCooldown();
          return;
        }

        schedulePolishCooldown(parsed.endsAt);
      } catch {
        clearInMemoryPolishCooldown();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [filledFieldCount]);

  useEffect(() => {
    let dailyUsageRolloverTimer: ReturnType<typeof setTimeout> | null = null;

    const refreshDailyUsage = () => {
      setPolishDailyCount(readPolishDailyUsage(window.localStorage).count);
    };

    const scheduleDailyUsageRefresh = () => {
      const nextLocalMidnight = new Date();
      nextLocalMidnight.setHours(24, 0, 0, 0);
      const delay = Math.max(1, nextLocalMidnight.getTime() - Date.now());

      dailyUsageRolloverTimer = setTimeout(() => {
        refreshDailyUsage();
        scheduleDailyUsageRefresh();
      }, delay);
    };

    const handleResume = () => {
      refreshDailyUsage();
      if (dailyUsageRolloverTimer) {
        clearTimeout(dailyUsageRolloverTimer);
      }
      scheduleDailyUsageRefresh();
    };

    scheduleDailyUsageRefresh();
    document.addEventListener("visibilitychange", handleResume);
    window.addEventListener("focus", handleResume);
    window.addEventListener("pageshow", handleResume);

    return () => {
      if (dailyUsageRolloverTimer) {
        clearTimeout(dailyUsageRolloverTimer);
      }
      document.removeEventListener("visibilitychange", handleResume);
      window.removeEventListener("focus", handleResume);
      window.removeEventListener("pageshow", handleResume);
    };
  }, []);

  useEffect(() => {
    if (previousFilledFieldCountRef.current === filledFieldCount) return;
    previousFilledFieldCountRef.current = filledFieldCount;

    clearPersistedPolishCooldown();
    clearInMemoryPolishCooldown();
  }, [filledFieldCount]);

  const startPolishCooldown = () => {
    const cooldownEndsAt = Date.now() + POLISH_COOLDOWN_MS;
    persistPolishCooldown(cooldownEndsAt, filledFieldCount);
    schedulePolishCooldown(cooldownEndsAt);
  };

  const handlePolish = async () => {
    if (polishRequestInFlightRef.current || polishCooldownRef.current) return;
    if (captchaRequired && !captchaToken) {
      setPolish({ status: "error", message: "Please complete the verification below before generating." });
      return;
    }
    const storage = typeof window === "undefined" ? null : window.localStorage;
    const currentDailyUsage = readPolishDailyUsage(storage);
    if (currentDailyUsage.count >= POLISH_DAILY_LIMIT) {
      setPolishDailyCount(currentDailyUsage.count);
      setPolish({
        status: "error",
        message: "Daily AI draft limit reached on this browser. Please try again tomorrow.",
      });
      return;
    }
    const dailyUsage = consumePolishDailyUsage(
      storage,
    );
    setPolishDailyCount(dailyUsage.count);
    if (dailyUsage.count !== currentDailyUsage.count + 1) {
      setPolish({
        status: "error",
        message: "Daily AI draft limit reached on this browser. Please try again tomorrow.",
      });
      return;
    }
    polishRequestInFlightRef.current = true;
    setPolish({ status: "loading" });
    setCheckboxChecked(false);

    try {
      const res = await fetch("/api/mitigation/polish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          ...(captchaToken && captchaToken !== "not-required" ? { captchaToken } : {}),
        }),
      });
      const data = await res.json();
      if (data.success) {
        const today = new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
        const header = [
          "AI-POLISHED DRAFT: NOT FOR FILING WITHOUT ATTORNEY REVIEW",
          `Prepared: ${today}`,
          ...(form.clientName ? [`Client: ${form.clientName}`] : []),
          ...(form.caseNumber ? [`Case No.: ${form.caseNumber}`] : []),
          ...(form.caseContext ? [`Context: ${form.caseContext}`] : []),
          "",
        ].join("\n");
        const full = header + data.polishedText;
        setEditedText(full);
        setPolish({ status: "done", text: full });
      } else {
        setPolish({ status: "error", message: data.error ?? "Unknown error." });
        // The Turnstile token is single-use — force a fresh widget rather
        // than let the user retry with an already-spent token.
        resetCaptcha();
        setCaptchaAttempt((n) => n + 1);
      }
    } catch {
      setPolish({ status: "error", message: "Network error. Please try again." });
      resetCaptcha();
      setCaptchaAttempt((n) => n + 1);
    } finally {
      polishRequestInFlightRef.current = false;
      startPolishCooldown();
    }
  };

  const handlePolishCopy = async () => {
    try {
      await navigator.clipboard.writeText(editedText);
    } catch {
      const el = document.createElement("textarea");
      el.value = editedText;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setPolishCopied(true);
    setTimeout(() => setPolishCopied(false), 2000);
  };

  const handleDownloadPolishDocx = async () => {
    setPolishDocxLoading(true);
    try {
      const doc = createAiPolishedMitigationDraftDocument(buildPolishDocxParagraphs(editedText, form));
      const blob = await Packer.toBlob(doc);
      await validateDocxImageEntries(blob, "AI-polished mitigation draft");
      const safeName = form.clientName
        ? `mitigation-polished-draft-${form.clientName.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.docx`
        : "mitigation-polished-draft.docx";
      triggerDownload(blob, safeName);
    } finally {
      setPolishDocxLoading(false);
    }
  };

  const handlePrint = () => {
    const win = window.open("", "_blank");
    if (!win) return;

    const lines = editedText.split("\n");
    let clientName = "";
    let preparedDate = "";
    let caseNumber = "";
    let proceedingContext = "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (line.startsWith("Client:")) clientName = line.replace("Client:", "").trim();
      if (line.startsWith("Prepared:")) preparedDate = line.replace("Prepared:", "").trim();
      if (line.startsWith("Case No.:")) caseNumber = line.replace("Case No.:", "").trim();
      if (line.startsWith("Context:")) proceedingContext = line.replace("Context:", "").trim();
    }

    // Keep blank-line paragraph breaks while folding wrapped lines into one
    // printable narrative paragraph.
    const paragraphs: string[] = [];
    let currentParagraph: string[] = [];
    const flushParagraph = () => {
      if (currentParagraph.length > 0) {
        paragraphs.push(currentParagraph.join("\n"));
        currentParagraph = [];
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();

      // These lines are rendered in the print header or AI-specific callout.
      if (
        line.startsWith("AI-POLISHED DRAFT") ||
        line.startsWith("Prepared:") ||
        line.startsWith("Client:") ||
        line.startsWith("Case No.:") ||
        line.startsWith("Context:") ||
        line.startsWith("AI-generated.")
      ) {
        continue;
      }

      if (line === "") {
        flushParagraph();
        continue;
      }

      currentParagraph.push(line);
    }
    flushParagraph();

    const bodyContent = paragraphs
      .map((paragraph) => `<p class="narrative-para">${escHtml(paragraph)}</p>`)
      .join("\n");

    win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>AI-Polished Sentencing Mitigation Memorandum${clientName ? `: ${escHtml(clientName)}` : ""}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Times New Roman", Times, Georgia, serif;
      font-size: 12pt;
      line-height: 1.7;
      color: #111;
      background: #fff;
      padding: 1in;
      max-width: 8.5in;
      margin: 0 auto;
      position: relative;
    }

    @media print {
      body::before {
        content: "DRAFT";
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(-35deg);
        font-size: 96pt;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: 900;
        color: rgba(0,0,0,0.045);
        letter-spacing: 0.12em;
        pointer-events: none;
        z-index: 0;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }

    .doc-header {
      border-bottom: 2.5px solid #111;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .doc-header-title {
      text-align: center;
      font-size: 14pt;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      font-weight: bold;
      margin-bottom: 10px;
    }
    .doc-header-meta {
      display: grid;
      grid-template-columns: max-content minmax(0, 1fr);
      gap: 2px 12px;
      font-size: 10.5pt;
    }
    .doc-header-meta .meta-label {
      font-weight: bold;
      white-space: nowrap;
      color: #333;
    }
    .doc-header-meta .meta-value {
      min-width: 0;
      color: #111;
      overflow-wrap: anywhere;
      word-break: break-word;
    }

    .draft-callout {
      display: flex;
      flex-direction: column;
      gap: 3px;
      background: #fef9c3;
      border: 1.5px solid #ca8a04;
      border-left: 5px solid #b45309;
      padding: 10px 14px;
      border-radius: 3px;
      margin-bottom: 22px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .draft-label {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 10pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #92400e;
    }
    .draft-body {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9pt;
      color: #78350f;
    }

    .narrative-para {
      font-size: 11.5pt;
      margin-bottom: 12px;
      white-space: pre-wrap;
      orphans: 3;
      widows: 3;
    }

    @page {
      size: letter portrait;
      margin: 1in;
      @bottom-center {
        content: "Page " counter(page) " of " counter(pages);
        font-size: 9pt;
        font-family: Arial, Helvetica, sans-serif;
        color: #666;
      }
    }
    @page :first { @top-right { content: ""; } }

    @media print {
      body {
        padding: 0;
        max-width: none;
      }
      .draft-callout {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <div class="doc-header">
    <div class="doc-header-title">Sentencing Mitigation Memorandum</div>
    <div class="doc-header-meta">
      ${preparedDate ? `<span class="meta-label">Prepared:</span><span class="meta-value">${escHtml(preparedDate)}</span>` : ""}
      ${clientName ? `<span class="meta-label">Client:</span><span class="meta-value">${escHtml(clientName)}</span>` : ""}
      ${caseNumber ? `<span class="meta-label">Case No.:</span><span class="meta-value">${escHtml(caseNumber)}</span>` : ""}
      ${proceedingContext ? `<span class="meta-label">Context:</span><span class="meta-value">${escHtml(proceedingContext)}</span>` : ""}
    </div>
  </div>
  <div class="draft-callout" role="note">
    <span class="draft-label">AI-POLISHED DRAFT: Not for filing without attorney review</span>
    <span class="draft-body">AI-generated. You must edit and verify every claim before use. Do not file without attorney review.</span>
  </div>
  ${bodyContent}
</body>
</html>`);
    win.document.close();
    setTimeout(() => win.print(), 300);
  };

  return (
    <div className="mitigation-polish">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[var(--editorial-signal-soft)] border-b border-[var(--editorial-signal)]/30">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--editorial-signal)]" />
          <span className="text-sm font-semibold text-foreground">
            Polish with AI
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-background text-[var(--editorial-signal)] uppercase tracking-wide">
            Beta
          </span>
        </div>
        {polish.status !== "loading" && (
          <button
            type="button"
            onClick={handlePolish}
            disabled={
              !!(captchaRequired && !captchaToken) ||
              polishCooldown ||
              polishDailyCount >= POLISH_DAILY_LIMIT
            }
            className="min-h-[44px] flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {polishDailyCount >= POLISH_DAILY_LIMIT
              ? "Daily limit reached"
              : polishCooldown
                ? `${polish.status === "idle" ? "Generate narrative" : "Regenerate"} in ${polishCooldownSeconds}s…`
                : polish.status === "idle"
                  ? "Generate narrative"
                  : "Regenerate"}
          </button>
        )}
      </div>

      {/* Info banner */}
      <div className="px-4 py-2.5 bg-[var(--editorial-signal-soft)] border-b border-[var(--editorial-signal)]/20">
        <p className="text-[11px] text-foreground leading-relaxed">
          <span className="font-semibold">Field-locked:</span> Claude will only use information you entered; empty fields are skipped and nothing is inferred. Output is unlabeled prose; your structured summary above remains unchanged. Anthropic generally deletes API inputs and outputs within 30 days, with safety and legal exceptions.
          <span className="block mt-1">AI drafts used today on this browser: {polishDailyCount} of {POLISH_DAILY_LIMIT}.</span>
        </p>
      </div>

      {/* CAPTCHA verification — shown whenever the Generate/Regenerate button above is active */}
      {captchaRequired && polish.status !== "loading" && (
        <div className="px-4 py-3 bg-background border-b border-[var(--editorial-signal)]/20 flex justify-center">
          <TurnstileCaptcha key={captchaAttempt} onVerify={setCaptchaToken} size="normal" />
        </div>
      )}

      {/* Body */}
      <div className="px-4 py-4 bg-background space-y-4">
        {polish.status === "idle" && (
            <p className="text-sm text-muted-foreground text-center py-4">
            Click <span className="font-semibold text-[var(--editorial-signal)]">"Generate narrative"</span> above to convert your filled fields into court-ready prose.
          </p>
        )}

        {polish.status === "loading" && (
          <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin text-[var(--editorial-signal)]" />
            Generating narrative…
          </div>
        )}

        {polish.status === "error" && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 px-4 py-3">
            <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 dark:text-red-300">{polish.message}</p>
          </div>
        )}

        {polish.status === "done" && (
          <>
            {/* DRAFT label */}
            <div className="flex items-center gap-2 rounded-md border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/30 px-3 py-2">
              <span className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wider">
                ⚠ DRAFT
              </span>
              <span className="text-xs text-red-700 dark:text-red-400">
                AI-generated. You must edit and verify every claim before use. Do not file without attorney review.
              </span>
            </div>

            {/* Editable textarea */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <SquarePen className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Edit before copying
                </span>
              </div>
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={14}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring resize-y"
              />
            </div>

            {/* Pre-copy checklist */}
            <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 space-y-2">
              <p className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wide">
                Before copying — confirm:
              </p>
              <label className="flex items-start gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={checkboxChecked}
                  onChange={(e) => setCheckboxChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-amber-400 text-amber-600 focus:ring-amber-500 cursor-pointer"
                />
                <span className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed group-hover:text-amber-900 dark:group-hover:text-amber-200 transition-colors">
                  I have read and edited every sentence. Every factual claim is accurate and was provided by me. No statement implies guilt, admission, or wrongdoing.
                </span>
              </label>
            </div>

            {/* Copy + download actions */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handlePolishCopy}
                disabled={!checkboxChecked}
                className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {polishCopied ? (
                  <Check className="h-3.5 w-3.5 text-green-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {polishCopied ? "Copied" : "Copy polished draft"}
              </button>
              <button
                type="button"
                onClick={handleDownloadPolishDocx}
                disabled={!checkboxChecked || polishDocxLoading}
                className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Download className="h-3.5 w-3.5" />
                {polishDocxLoading ? "Building…" : "Download .docx"}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                disabled={!checkboxChecked}
                title="Opens your browser's print dialog. Choose 'Save as PDF' for a PDF copy."
                aria-label="Print or save polished draft as PDF: opens browser print dialog"
                className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / PDF
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Output panel ─── */

function OutputPanel({ output, form }: { output: string; form: FormState }) {
  const [copied, setCopied] = useState(false);
  const [docxLoading, setDocxLoading] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
    } catch {
      const el = document.createElement("textarea");
      el.value = output;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    triggerDownload(blob, "mitigation-summary-draft.txt");
  };

  const handleDownloadDocx = async () => {
    setDocxLoading(true);
    try {
      const doc = createMitigationDraftDocument(buildDocxParagraphs(output, form));
      const blob = await Packer.toBlob(doc);
      await validateDocxImageEntries(blob, "standard mitigation draft");
      triggerDownload(blob, "mitigation-summary-draft.docx");
    } finally {
      setDocxLoading(false);
    }
  };

  const handlePrint = () => {
    const win = window.open("", "_blank");
    if (!win) return;

    // Parse output lines into structured HTML sections
    const KNOWN_HEADERS = [
      "COMMUNITY TIES", "HOUSING STABILITY", "EMPLOYMENT",
      "TREATMENT PARTICIPATION", "FAMILY RESPONSIBILITIES",
      "CHARACTER REFERENCES", "ADDITIONAL CONTEXT",
    ];

    const lines = output.split("\n");
    const htmlParts: string[] = [];

    // Extract header metadata first so it can live in the header block
    let clientName = "";
    let preparedDate = "";
    let caseNumber = "";
    let proceedingContext = "";
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (line.startsWith("Client:")) clientName = line.replace("Client:", "").trim();
      if (line.startsWith("Prepared:")) preparedDate = line.replace("Prepared:", "").trim();
      if (line.startsWith("Case No.:")) caseNumber = line.replace("Case No.:", "").trim();
      if (line.startsWith("Context:")) proceedingContext = line.replace("Context:", "").trim();
    }

    let inList = false;
    const closeList = () => {
      if (inList) { htmlParts.push("</ul>"); inList = false; }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();

      // Skip dividers, title, and metadata lines (rendered in header block)
      if (/^─+$/.test(line)) continue;
      if (line === "MITIGATION SUMMARY — DRAFT") continue;
      if (line.startsWith("Prepared:") || line.startsWith("Client:") || line.startsWith("Case No.:") || line.startsWith("Context:")) continue;

      // Draft warning — render as prominent callout
      if (line.startsWith("Review every line")) {
        closeList();
        htmlParts.push(
          `<div class="draft-callout" role="note">` +
          `<span class="draft-label">DRAFT — Review before use</span>` +
          `<span class="draft-body">${escHtml(line)}</span>` +
          `</div>`
        );
        continue;
      }

      // Section headers — each gets a page-break hint
      if (KNOWN_HEADERS.includes(line)) {
        closeList();
        htmlParts.push(`<h2 class="section-head">${escHtml(line)}</h2>`);
        continue;
      }

      // Bullet items
      if (line.startsWith("• ")) {
        if (!inList) { htmlParts.push('<ul class="fact-list">'); inList = true; }
        htmlParts.push(`<li>${escHtml(line.slice(2))}</li>`);
        continue;
      }

      // Footer verification line
      if (line.startsWith("Verify every claim") || line.startsWith("This summary contains")) {
        closeList();
        htmlParts.push(`<p class="footer-note">${escHtml(line)}</p>`);
        continue;
      }

      // Blank line — spacer
      if (line === "") {
        closeList();
        continue;
      }

      // Free-form text (references, additional context)
      closeList();
      htmlParts.push(`<p class="body-para">${escHtml(line)}</p>`);
    }
    closeList();

    const bodyContent = htmlParts.join("\n");

    win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Sentencing Mitigation Memorandum${clientName ? `: ${clientName}` : ""}</title>
  <style>
    /* ── Reset ── */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    /* ── Body — screen preview ── */
    body {
      font-family: "Times New Roman", Times, Georgia, serif;
      font-size: 12pt;
      line-height: 1.7;
      color: #111;
      background: #fff;
      padding: 1in;
      max-width: 8.5in;
      margin: 0 auto;
      position: relative;
    }

    /* ── DRAFT watermark — shows on every printed page ── */
    @media print {
      body::before {
        content: "DRAFT";
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(-35deg);
        font-size: 96pt;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: 900;
        color: rgba(0,0,0,0.045);
        letter-spacing: 0.12em;
        pointer-events: none;
        z-index: 0;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }

    /* ── Document header block ── */
    .doc-header {
      border-bottom: 2.5px solid #111;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .doc-header-title {
      text-align: center;
      font-size: 14pt;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      font-weight: bold;
      margin-bottom: 10px;
    }
    .doc-header-meta {
      display: grid;
      grid-template-columns: max-content minmax(0, 1fr);
      gap: 2px 12px;
      font-size: 10.5pt;
    }
    .doc-header-meta .meta-label {
      font-weight: bold;
      white-space: nowrap;
      color: #333;
    }
    .doc-header-meta .meta-value {
      min-width: 0;
      color: #111;
      overflow-wrap: anywhere;
      word-break: break-word;
    }

    /* ── DRAFT callout ── */
    .draft-callout {
      display: flex;
      flex-direction: column;
      gap: 3px;
      background: #fef9c3;
      border: 1.5px solid #ca8a04;
      border-left: 5px solid #b45309;
      padding: 10px 14px;
      border-radius: 3px;
      margin-bottom: 20px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .draft-label {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 10pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #92400e;
    }
    .draft-body {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9pt;
      color: #78350f;
    }

    /* ── Section headings ── */
    .section-head {
      font-size: 10.5pt;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: bold;
      border-bottom: 1px solid #444;
      padding-bottom: 3px;
      margin-top: 26px;
      margin-bottom: 8px;
      break-after: avoid;
      page-break-after: avoid;
      orphans: 3;
      widows: 3;
    }

    /* ── Bullet lists ── */
    .fact-list {
      list-style: none;
      padding-left: 0;
      margin: 4px 0 10px 0;
    }
    .fact-list li {
      padding-left: 1.3em;
      text-indent: -1.3em;
      margin-bottom: 5px;
      font-size: 11pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .fact-list li::before { content: "\\2022\\00A0"; }

    /* ── Body paragraphs ── */
    .body-para {
      font-size: 11pt;
      margin-bottom: 7px;
    }

    /* ── Footer note ── */
    .footer-note {
      font-size: 9pt;
      font-style: italic;
      color: #555;
      margin-top: 28px;
      border-top: 1px solid #ccc;
      padding-top: 10px;
    }

    /* ── @page: letter with 1-inch margins + page numbers ── */
    @page {
      size: letter portrait;
      margin: 1in;
      @bottom-center {
        content: "Page " counter(page) " of " counter(pages);
        font-size: 9pt;
        font-family: Arial, Helvetica, sans-serif;
        color: #666;
      }
    }
    @page :first {
      @top-right { content: ""; }
    }

    @media print {
      body {
        padding: 0;
        max-width: none;
      }
      .draft-callout {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .section-head {
        break-after: avoid;
        page-break-after: avoid;
      }
      .fact-list li {
        break-inside: avoid;
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="doc-header">
    <div class="doc-header-title">Sentencing Mitigation Memorandum</div>
    <div class="doc-header-meta">
      ${preparedDate ? `<span class="meta-label">Prepared:</span><span class="meta-value">${escHtml(preparedDate)}</span>` : ""}
      ${clientName ? `<span class="meta-label">Client:</span><span class="meta-value">${escHtml(clientName)}</span>` : ""}
      ${caseNumber ? `<span class="meta-label">Case No.:</span><span class="meta-value">${escHtml(caseNumber)}</span>` : ""}
      ${proceedingContext ? `<span class="meta-label">Context:</span><span class="meta-value">${escHtml(proceedingContext)}</span>` : ""}
    </div>
  </div>
  ${bodyContent}
</body>
</html>`);
    win.document.close();
    setTimeout(() => win.print(), 300);
  };

  const empty = !output;

  return (
    <div className="mitigation-output">
      <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-b border-border">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <h2>Summary output</h2>
        </div>
      </div>
      {!empty && (
        <div className="flex flex-wrap gap-2 px-4 py-2.5 border-b border-border bg-muted/10">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            .txt
          </button>
          <button
            type="button"
            onClick={handleDownloadDocx}
            disabled={docxLoading}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            {docxLoading ? "Building…" : ".docx"}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            title="Opens your browser's print dialog. Choose 'Save as PDF' for a PDF copy."
            aria-label="Print or save as PDF: opens browser print dialog"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </button>
        </div>
      )}

      {empty ? (
        <div className="px-5 py-10 text-center text-sm text-muted-foreground">
          Fill in the fields above and your summary will appear here.
        </div>
      ) : (
        <>
          <div className="flex items-start gap-2 px-4 py-3 bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              <span className="font-semibold">Draft only.</span> This summary contains only information you entered. Verify every claim independently before including it in any court filing or communication.
            </p>
          </div>
          <pre className="px-5 py-5 text-xs text-foreground font-mono leading-relaxed whitespace-pre-wrap overflow-x-auto">
            {output}
          </pre>
        </>
      )}
    </div>
  );
}

/* ─── Polish wrapper (only rendered when there is output) ─── */

function OutputWithPolish({ output, form }: { output: string; form: FormState }) {
  return (
    <>
      <OutputPanel output={output} form={form} />
      {output && <PolishPanel form={form} />}
    </>
  );
}

/* ─── Main page ─── */

export default function MitigationBuilder() {
  useScrollToTop();
  const [form, setForm] = useState<FormState>(EMPTY);

  function set(key: keyof FormState) {
    return (value: string) => setForm((f) => ({ ...f, [key]: value }));
  }

  function countFilled(...keys: (keyof FormState)[]): number {
    return keys.filter((k) => form[k].trim() !== "").length;
  }

  const output = generateOutput(form);

  const fieldCount = Object.values(form).filter(value => value.trim()).length;
  const formSize = Object.keys(EMPTY).length;

  return (
    <ScanFirstPageFrame mainClassName="mitigation-page">
      <div className="mitigation-workspace" lang="en">
        <header>
          <Link href="/for-advocates">Advocate Hub</Link>
          <h1>Mitigation <span>Builder</span></h1>
          <p>Organize community ties, housing, employment, treatment and family responsibilities into a structured summary for attorney review at bail, diversion or sentencing hearings.</p>
        </header>
        <aside className="mitigation-notice">
          <p><span className="font-semibold">For attorney use or use under direct attorney supervision.</span> This tool does not create legal advice, and documents it produces are not automatically privileged. If you are the attorney of record, printed output may constitute attorney work product. If you are not an attorney, this document is not privileged and may be subject to disclosure. Review any output with supervising counsel before retaining or sharing it.</p>
          <p>The structured summary is prepared in this browser. Choosing “Generate narrative” sends the information you entered for AI processing.</p>
        </aside>
        <nav className="mitigation-progress" aria-label="Intake progress">
          <span role="status">7 social history sections · {fieldCount} of {formSize} fields filled</span>
          <a href="#mitigation-summary">View structured summary</a>
        </nav>
        <div>
            <section aria-label="Header information" className="mitigation-identifiers">
              <h2>Header information</h2>
              <div className="mitigation-fields">
              <div>
                <Label htmlFor="mitigation-client-name" hint="optional">Client name or identifier</Label>
                <Input
                  id="mitigation-client-name"
                  value={form.clientName}
                  onChange={set("clientName")}
                  placeholder="e.g. J. Smith — or leave blank"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-caseNumber" hint="optional">Case / docket number</Label>
                <Input
                  id="mitigation-caseNumber"
                  value={form.caseNumber}
                  onChange={set("caseNumber")}
                  placeholder="e.g. 2024-CR-00512"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-caseContext" hint="optional">Proceeding context</Label>
                <Input
                  id="mitigation-caseContext"
                  value={form.caseContext}
                  onChange={set("caseContext")}
                  placeholder="e.g. Bail hearing, diversion application, sentencing memo"
                />
              </div>
            </div>

            </section>

            {/* Domain 1 — Community Ties */}
            <Domain
              title="Community Ties"
              filled={countFilled("yearsInCommunity", "familyNearby", "communityInvolvement")}
              defaultOpen
            >
              <div>
                <Label htmlFor="mitigation-years-in-community" hint="optional">Time in community</Label>
                <Input
                  id="mitigation-years-in-community"
                  value={form.yearsInCommunity}
                  onChange={set("yearsInCommunity")}
                  placeholder="e.g. 12 years in [city/neighborhood]"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-familyNearby" hint="optional">Family members in the area</Label>
                <Input
                  id="mitigation-familyNearby"
                  value={form.familyNearby}
                  onChange={set("familyNearby")}
                  placeholder="e.g. Mother, two siblings, spouse"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-communityInvolvement" hint="optional">Civic, religious, or community involvement</Label>
                <Textarea
                  id="mitigation-communityInvolvement"
                  value={form.communityInvolvement}
                  onChange={set("communityInvolvement")}
                  placeholder="e.g. Volunteer at local food pantry, active member of church, coaches youth soccer"
                  rows={2}
                />
              </div>
            </Domain>

            {/* Domain 2 — Housing */}
            <Domain
              title="Housing Stability"
              filled={countFilled("housingStatus", "housingDuration", "dependentsAtHome")}
            >
              <div>
                <Label htmlFor="mitigation-housingStatus">Current housing status</Label>
                <Select
                  id="mitigation-housingStatus"
                  value={form.housingStatus}
                  onChange={set("housingStatus")}
                  placeholder="Select status…"
                  options={[
                    "Stable — own home",
                    "Stable — renting",
                    "Living with family",
                    "Transitional housing",
                    "Housing at risk",
                    "Currently unhoused",
                    "Other (describe in notes)",
                  ]}
                />
              </div>
              <div>
                <Label htmlFor="mitigation-housingDuration" hint="optional">Duration at current address</Label>
                <Input
                  id="mitigation-housingDuration"
                  value={form.housingDuration}
                  onChange={set("housingDuration")}
                  placeholder="e.g. 3 years, 8 months"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-dependentsAtHome" hint="optional">Dependents living at home</Label>
                <Input
                  id="mitigation-dependentsAtHome"
                  value={form.dependentsAtHome}
                  onChange={set("dependentsAtHome")}
                  placeholder="e.g. Two minor children, ages 4 and 7"
                />
              </div>
            </Domain>

            {/* Domain 3 — Employment */}
            <Domain
              title="Employment"
              filled={countFilled("employmentStatus", "employer", "employmentDuration", "employerNote")}
            >
              <div>
                <Label htmlFor="mitigation-employmentStatus">Employment status</Label>
                <Select
                  id="mitigation-employmentStatus"
                  value={form.employmentStatus}
                  onChange={set("employmentStatus")}
                  placeholder="Select status…"
                  options={[
                    "Employed full-time",
                    "Employed part-time",
                    "Self-employed",
                    "Unemployed — actively seeking",
                    "Unemployed — unable to work",
                    "Student",
                    "Retired",
                  ]}
                />
              </div>
              <div>
                <Label htmlFor="mitigation-employer" hint="optional">Employer (only if client consents to disclosure)</Label>
                <Input
                  id="mitigation-employer"
                  value={form.employer}
                  onChange={set("employer")}
                  placeholder="Employer name or industry"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-employmentDuration" hint="optional">Duration of employment</Label>
                <Input
                  id="mitigation-employmentDuration"
                  value={form.employmentDuration}
                  onChange={set("employmentDuration")}
                  placeholder="e.g. 4 years, 6 months"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-employerNote" hint="optional">Employer relationship or willingness to retain</Label>
                <Textarea
                  id="mitigation-employerNote"
                  value={form.employerNote}
                  onChange={set("employerNote")}
                  placeholder="e.g. Supervisor has expressed willingness to hold position pending resolution"
                  rows={2}
                />
              </div>
            </Domain>

            {/* Domain 4 — Treatment */}
            <Domain
              title="Treatment Participation"
              filled={countFilled("mentalHealthTreatment", "substanceTreatment", "treatmentDocumentation")}
            >
              <div>
                <Label htmlFor="mitigation-mentalHealthTreatment" hint="optional">Mental health treatment</Label>
                <Textarea
                  id="mitigation-mentalHealthTreatment"
                  value={form.mentalHealthTreatment}
                  onChange={set("mentalHealthTreatment")}
                  placeholder="e.g. Engaged in weekly outpatient therapy since [date]; diagnosis not required"
                  rows={2}
                />
              </div>
              <div>
                <Label htmlFor="mitigation-substanceTreatment" hint="optional">Substance use treatment</Label>
                <Textarea
                  id="mitigation-substanceTreatment"
                  value={form.substanceTreatment}
                  onChange={set("substanceTreatment")}
                  placeholder="e.g. Completed 6-month outpatient program at [program]; currently attending weekly meetings"
                  rows={2}
                />
              </div>
              <div>
                <Label htmlFor="mitigation-treatmentDocumentation" hint="optional">Documentation available</Label>
                <Input
                  id="mitigation-treatmentDocumentation"
                  value={form.treatmentDocumentation}
                  onChange={set("treatmentDocumentation")}
                  placeholder="e.g. Attendance records, provider letter, program certificate"
                />
              </div>
            </Domain>

            {/* Domain 5 — Family responsibilities */}
            <Domain
              title="Family Responsibilities"
              filled={countFilled("caregiverStatus", "numberOfDependents", "providerStatus", "familyContext")}
            >
              <div>
                <Label htmlFor="mitigation-caregiverStatus">Primary caregiver role</Label>
                <Select
                  id="mitigation-caregiverStatus"
                  value={form.caregiverStatus}
                  onChange={set("caregiverStatus")}
                  placeholder="Select…"
                  options={[
                    "Yes — primary caregiver",
                    "Yes — co-caregiver",
                    "No caregiver role",
                  ]}
                />
              </div>
              <div>
                <Label htmlFor="mitigation-numberOfDependents" hint="optional">Number and ages of dependents</Label>
                <Input
                  id="mitigation-numberOfDependents"
                  value={form.numberOfDependents}
                  onChange={set("numberOfDependents")}
                  placeholder="e.g. 3 children (ages 2, 5, 9); elderly parent"
                />
              </div>
              <div>
                <Label htmlFor="mitigation-providerStatus">Financial provider role</Label>
                <Select
                  id="mitigation-providerStatus"
                  value={form.providerStatus}
                  onChange={set("providerStatus")}
                  placeholder="Select…"
                  options={[
                    "Sole financial provider",
                    "Primary financial provider",
                    "Co-provider",
                    "Not primary provider",
                  ]}
                />
              </div>
              <div>
                <Label htmlFor="mitigation-familyContext" hint="optional">Additional family context</Label>
                <Textarea
                  id="mitigation-familyContext"
                  value={form.familyContext}
                  onChange={set("familyContext")}
                  placeholder="e.g. Caring for parent with dementia; only licensed driver in household"
                  rows={2}
                />
              </div>
            </Domain>

            {/* Domain 6 — Character references */}
            <Domain
              title="Character References"
              filled={countFilled("references")}
            >
              <div>
                <Label htmlFor="mitigation-references" hint="list one per line">
                  References — name, relationship, capacity to speak
                </Label>
                <Textarea
                  id="mitigation-references"
                  value={form.references}
                  onChange={set("references")}
                  placeholder={
                    "Maria Gonzalez — employer of 4 years — can speak to work ethic and reliability\n" +
                    "Pastor James Hill — faith community leader — can speak to character and community ties\n" +
                    "Dr. Sarah Park — therapist — can provide letter regarding treatment progress"
                  }
                  rows={5}
                />
              </div>
            </Domain>

            {/* Domain 7 — Additional context */}
            <Domain
              title="Additional Context"
              filled={countFilled("additionalContext")}
            >
              <div>
                <Label htmlFor="mitigation-additionalContext" hint="advocate's discretion">
                  Trauma history, health context, or other relevant background
                </Label>
                <Textarea
                  id="mitigation-additionalContext"
                  value={form.additionalContext}
                  onChange={set("additionalContext")}
                  placeholder="Include only what the advocate has determined is appropriate to disclose and has been discussed with the client. This section is free-form."
                  rows={4}
                />
              </div>
            </Domain>

            {/* Clear button */}
            {fieldCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Clear all fields? This cannot be undone.")) {
                    setForm(EMPTY);
                  }
                }}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors underline underline-offset-2"
              >
                Clear all fields
              </button>
            )}
          </div>

          <div id="mitigation-summary" tabIndex={-1}>
            <OutputWithPolish output={output} form={form} />

            {/* Cross-links to reputation page */}
            <div className="mitigation-related">
              <p className="font-semibold mb-3">
                After the case resolves
              </p>
              <div className="space-y-2">
                {[
                  { label: "Expungement & record sealing eligibility", href: "/support/reputation/eligibility" },
                  { label: "Rap sheet review & error correction", href: "/support/reputation#rap-sheet" },
                  { label: "Background check rights (FCRA)", href: "/support/reputation#fcra-rights" },
                  { label: "Certificates of relief", href: "/support/reputation#certificates-of-relief" },
                  { label: "Employer & landlord communication templates", href: "/support/reputation#reputation-comms" },
                ].map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center justify-between text-xs text-muted-foreground hover:text-foreground transition-colors py-1 border-b border-border/30 last:border-0"
                  >
                    {label}
                    <span className="text-muted-foreground/50 ml-2">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
      </div>
    </ScanFirstPageFrame>
  );
}
