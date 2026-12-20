import { AlertTriangle, type LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  hint,
  action,
}: {
  icon: LucideIcon;
  title: string;
  hint: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="sf-state">
      <span className="sf-icon-circle">
        <Icon size={22} aria-hidden />
      </span>
      <h2>{title}</h2>
      <p>{hint}</p>
      {action}
    </div>
  );
}

export function ErrorState({ text, action }: { text: string; action?: React.ReactNode }) {
  return (
    <div className="sf-state sf-state--error" role="alert">
      <span className="sf-icon-circle">
        <AlertTriangle size={22} aria-hidden />
      </span>
      <h2>{text}</h2>
      <p>Check your connection and try again. If it keeps happening, call the shop.</p>
      {action}
    </div>
  );
}

export function SkeletonGrid({ count = 8, label = "Loading shoes" }: { count?: number; label?: string }) {
  return (
    <ul className="sf-grid sf-grid--4" aria-busy="true" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="sf-skel-card" aria-hidden>
          <div className="ps-skeleton" />
          <div className="ps-skeleton" style={{ height: 12, width: "40%" }} />
          <div className="ps-skeleton" style={{ height: 16, width: "80%" }} />
          <div className="ps-skeleton" style={{ height: 16, width: "50%" }} />
        </li>
      ))}
    </ul>
  );
}
