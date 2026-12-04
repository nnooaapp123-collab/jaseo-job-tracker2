import "./_group.css";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  Landmark,
  Pencil,
  Trash2,
  Wallet,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fmt = (value: number) => `Rp ${value.toLocaleString("id-ID")}`;

const summary = [
  { label: "Total Saldo Semua Rekening", value: 1_250_000, icon: Wallet, color: "text-emerald-600", bg: "bg-emerald-100" },
  { label: "Total Saldo Ditahan", value: 300_000, icon: Wallet, color: "text-amber-600", bg: "bg-amber-100" },
  { label: "Saldo Tersedia", value: 950_000, icon: Wallet, color: "text-emerald-600", bg: "bg-emerald-100" },
  { label: "Total Masuk", value: 5_400_000, icon: ArrowDownLeft, color: "text-emerald-600", bg: "bg-emerald-100" },
  { label: "Total Keluar", value: 4_150_000, icon: ArrowUpRight, color: "text-red-500", bg: "bg-red-100" },
];

const accountMetrics = [
  { label: "Saldo", value: 1_250_000, color: "text-emerald-600", emphasis: true },
  { label: "Ditahan", value: 300_000, color: "text-amber-600" },
  { label: "Tersedia", value: 950_000, color: "text-emerald-600" },
  { label: "Masuk", value: 5_400_000, color: "text-emerald-600" },
  { label: "Keluar", value: 4_150_000, color: "text-red-500" },
];

export function Responsive() {
  return (
    <main className="min-h-[100dvh] overflow-x-hidden bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl space-y-5 px-4 py-5 sm:space-y-6 sm:px-6 sm:py-7">
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight">Rekening Bank</h1>
            <p className="mt-1 text-sm text-muted-foreground">Saldo dan mutasi per rekening perusahaan</p>
          </div>
          <Button size="sm" className="shrink-0 gap-1.5">
            <span aria-hidden>＋</span>
            Tambah Rekening
          </Button>
        </header>

        <section aria-label="Ringkasan saldo" className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {summary.map((item) => (
            <Card key={item.label} className="min-w-0 border-border/80 shadow-sm">
              <CardContent className="flex min-h-[108px] items-start justify-between gap-3 p-4 sm:p-5">
                <div className="min-w-0 flex-1">
                  <p className="max-w-[17rem] text-[13px] leading-snug text-muted-foreground">{item.label}</p>
                  <p className={cn("mt-2 break-words text-[clamp(1.15rem,2.5vw,1.5rem)] font-bold leading-tight tracking-tight tabular-nums", item.color)}>
                    {fmt(item.value)}
                  </p>
                </div>
                <div className={cn("mt-0.5 shrink-0 rounded-lg p-2.5", item.bg)}>
                  <item.icon className={cn("h-5 w-5", item.color)} />
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <Card className="min-w-0 overflow-hidden border-border/80 shadow-sm">
          <CardContent className="p-4 sm:p-5">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Landmark className="h-4 w-4 text-primary" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-semibold">Bca</h2>
                 <p className="mt-0.5 text-xs tracking-[0.08em] text-muted-foreground">•••• 4321</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button aria-label="Edit rekening" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button aria-label="Hapus rekening" variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 border-t border-border/80 pt-4 sm:grid-cols-3 lg:grid-cols-5">
              {accountMetrics.map((metric) => (
                <div key={metric.label} className="min-w-0 rounded-md bg-muted/40 px-3 py-2.5 text-left sm:bg-transparent sm:px-0 sm:py-0">
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className={cn(
                    "mt-1 break-words text-sm tabular-nums leading-snug",
                    metric.emphasis ? "font-bold" : "font-medium",
                    metric.color,
                  )}>
                    {fmt(metric.value)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex min-w-0 items-center justify-between gap-3 border-t border-border/70 pt-3">
              <p className="min-w-0 break-words text-xs leading-relaxed text-muted-foreground">
                {fmt(5_400_000)} dari order <span className="px-1">·</span> {fmt(0)} manual
              </p>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
