import "./_group.css";
import { ArrowDownLeft, ArrowUpRight, ChevronRight, Landmark, Pencil, Trash2, Wallet } from "lucide-react";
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

export function Current() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Rekening Bank</h1>
            <p className="text-sm text-muted-foreground">Saldo dan mutasi per rekening perusahaan</p>
          </div>
          <Button size="sm" className="gap-1.5"><span aria-hidden>＋</span>Tambah Rekening</Button>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {summary.map((item) => (
            <Card key={item.label}>
              <CardContent className="pt-5 pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className={cn("mt-1 text-2xl font-bold", item.color)}>{fmt(item.value)}</p>
                  </div>
                  <div className={cn("rounded-lg p-2", item.bg)}>
                    <item.icon className={cn("h-5 w-5", item.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Landmark className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate font-semibold">Bca</span>
                </div>
                <p className="ml-6 mt-0.5 text-xs text-muted-foreground">•••• 4321</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7"><Pencil className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t pt-3 text-center sm:grid-cols-5">
              <div><p className="text-xs text-muted-foreground">Saldo</p><p className="text-sm font-bold text-emerald-600">{fmt(1_250_000)}</p></div>
              <div><p className="text-xs text-muted-foreground">Ditahan</p><p className="text-sm font-medium text-amber-600">{fmt(300_000)}</p></div>
              <div><p className="text-xs text-muted-foreground">Tersedia</p><p className="text-sm font-medium text-emerald-600">{fmt(950_000)}</p></div>
              <div><p className="text-xs text-muted-foreground">Masuk</p><p className="text-sm font-medium text-emerald-600">{fmt(5_400_000)}</p></div>
              <div><p className="text-xs text-muted-foreground">Keluar</p><p className="text-sm font-medium text-red-500">{fmt(4_150_000)}</p></div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{fmt(5_400_000)} dari order · {fmt(0)} manual</p>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
