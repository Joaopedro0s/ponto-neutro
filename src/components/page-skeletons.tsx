import { Skeleton } from "@/components/ui/skeleton";

// Esqueletos de carregamento (loading.tsx) no formato das telas: cabeçalho + tabela ou grade da agenda.

function LoadingShell({ children }: { children: React.ReactNode }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-5">
      <span className="sr-only">Carregando…</span>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-10 w-56" />
          <Skeleton className="h-4 w-40" />
        </div>
        <Skeleton className="h-11 w-44" />
      </div>
      {children}
    </div>
  );
}

export function TableSkeleton() {
  return (
    <LoadingShell>
      <Skeleton className="h-11 w-full max-w-2xl" />
      <div className="overflow-clip rounded-xl border bg-card">
        <Skeleton className="h-11 rounded-none" />
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 border-t px-5 py-3.5">
            <Skeleton className="h-4 flex-[2]" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="hidden h-4 flex-1 sm:block" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </LoadingShell>
  );
}

export function AgendaSkeleton() {
  return (
    <LoadingShell>
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-11 w-24" />
        <Skeleton className="h-11 w-32" />
        <Skeleton className="h-11 w-40" />
      </div>
      <div className="grid gap-3 md:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className={i > 0 ? "hidden flex-col gap-2 md:flex" : "flex flex-col gap-2"}>
            <Skeleton className="h-8" />
            <Skeleton className="h-20 rounded-xl" />
            <Skeleton className="h-28 rounded-xl" />
            <Skeleton className="h-16 rounded-xl" />
          </div>
        ))}
      </div>
    </LoadingShell>
  );
}
