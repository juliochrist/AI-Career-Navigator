import Link from "next/link";
import { ArrowRight, Clock, History, ListChecks, Sparkles } from "lucide-react";
import { redirect } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <DashboardLayout>
        <Card className="p-6">
          <h1 className="text-2xl font-semibold">Supabase belum dikonfigurasi</h1>
          <p className="mt-3 text-sm text-muted-foreground">Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local` untuk memakai auth dan database.</p>
        </Card>
      </DashboardLayout>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: latestResults } = await supabase
    .from("assessment_results")
    .select("id, top_careers, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <DashboardLayout>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section>
          <p className="text-sm font-medium text-primary">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold">Halo, {user.email}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Mulai asesmen karier, simpan hasil, dan bandingkan perkembangan rekomendasimu dari waktu ke waktu.
          </p>
          <Card className="mt-8 p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Sparkles className="size-7 text-primary" />
                <h2 className="mt-4 text-2xl font-semibold">Tes karier digital 30 pertanyaan</h2>
                <p className="mt-2 text-sm text-muted-foreground">Estimasi waktu 7-10 menit. Hasil langsung muncul setelah selesai.</p>
              </div>
              <Button asChild size="lg">
                <Link href="/dashboard/assessment">
                  Mulai Tes
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
            </div>
          </Card>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { icon: ListChecks, title: "30 pertanyaan", text: "Minat, komunikasi, bisnis, data, dan gaya kerja." },
              { icon: Clock, title: "Hasil instan", text: "Rule-based scoring tanpa menunggu API eksternal." },
              { icon: History, title: "Riwayat hasil", text: "Simpan dan buka kembali rekomendasi terdahulu." },
            ].map(({ icon: Icon, title, text }) => (
              <Card className="p-5" key={title}>
                <Icon className="size-5 text-primary" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </Card>
            ))}
          </div>
        </section>

        <aside>
          <Card className="p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-semibold">Riwayat terbaru</h2>
              <Button asChild size="sm" variant="ghost">
                <Link href="/dashboard/history">Lihat semua</Link>
              </Button>
            </div>
            <div className="mt-4 space-y-3">
              {latestResults?.length ? (
                latestResults.map((item) => {
                  const topCareer = Array.isArray(item.top_careers) ? item.top_careers[0] : null;
                  return (
                    <Link key={item.id} href={`/dashboard/results/${item.id}`} className="block rounded-md border border-border bg-secondary/40 p-3 hover:border-primary">
                      <p className="font-medium">{topCareer?.name ?? "Hasil asesmen"}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{topCareer?.percentage ?? 0}% kecocokan</p>
                    </Link>
                  );
                })
              ) : (
                <div className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
                  Belum ada hasil tersimpan. Selesaikan tes pertama untuk mengisi riwayat.
                </div>
              )}
            </div>
          </Card>
        </aside>
      </div>
    </DashboardLayout>
  );
}
