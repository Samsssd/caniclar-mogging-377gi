import { Loader2, AlertTriangle, SearchX } from "lucide-react";

export function LoadingState({
  label = "Chargement…",
}: {
  label?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-faint">
      <Loader2 className="h-7 w-7 animate-spin text-sun-500" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

export function ErrorState({
  message = "Une erreur est survenue.",
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-ember/20 bg-ember/5 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ember/10">
        <AlertTriangle className="h-7 w-7 text-ember" />
      </span>
      <p className="max-w-sm text-sm font-medium text-ink-soft">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-sun-700"
        >
          Réessayer
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = "Rien à afficher pour le moment",
  hint,
}: {
  title?: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-sand-300 bg-paper-deep/50 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sand-100">
        <SearchX className="h-7 w-7 text-ink-faint" />
      </span>
      <p className="text-base font-semibold text-ink">{title}</p>
      {hint && <p className="max-w-sm text-sm text-ink-faint">{hint}</p>}
    </div>
  );
}
