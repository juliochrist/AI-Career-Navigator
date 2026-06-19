import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { redirect } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

type HistoryRow = {
  id: string;
  top_careers: { name: string; percentage: number }[];
  created_at: string;
};

export default async function HistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: results } = await supabase
    .from("assessment_results")
    .select("id, top_careers, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .returns<HistoryRow[]>();

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-primary">Riwayat hasil</p>
          <h1 className="mt-2 text-3xl font-semibold">Perjalanan rekomendasi kariermu</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard/assessment">Ambil Tes Lagi</Link>
        </Button>
      </div>

      <div className="mt-8 space-y-4">
        {results?.length ? (
          results.map((result) => {
            const top = result.top_careers[0];
            return (
              <Card key={result.id} className="p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="size-4" />
                      {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(result.created_at))}
                    </div>
                    <h2 className="mt-2 text-xl font-semibold">{top?.name ?? "Hasil asesmen"}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{top?.percentage ?? 0}% kecocokan</p>
                  </div>
                  <Button asChild variant="secondary">
                    <Link href={`/dashboard/results/${result.id}`}>
                      Buka detail
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })
        ) : (
          <Card className="p-8 text-center">
            <h2 className="text-xl font-semibold">Belum ada riwayat</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">Selesaikan asesmen dan tekan Simpan Hasil agar rekomendasimu muncul di sini.</p>
            <Button asChild className="mt-5">
              <Link href="/dashboard/assessment">Mulai Tes</Link>
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
