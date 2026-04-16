import { PatchStatus, PatchSeverity } from "@/types";
import { statusClasses, severityClasses, statusDotClass } from "@/lib/utils";

interface StatusBadgeProps {
  status: PatchStatus;
}

interface SeverityBadgeProps {
  severity: PatchSeverity;
}

/** Displays a coloured status pill */
export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusClasses(status)}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass(status)}`} />
      {status}
    </span>
  );
}

/** Displays a coloured severity pill */
export function SeverityBadge({ severity }: SeverityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${severityClasses(severity)}`}
    >
      {severity === "Critical" && <span className="mr-1">⚠</span>}
      {severity}
    </span>
  );
}
