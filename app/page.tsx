import Link from "next/link";
import { ArrowRight, BarChart3, BrainCircuit, CheckCircle2, Compass, FileText, GraduationCap, LineChart, Route, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

export default async function HomePage() {
  let user = null;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const response = await supabase.auth.getUser();
    user = response.data.user;
  }

  const startHref = user ? "/dashboard/assessment" : "/register";

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar isLoggedIn={Boolean(user)} />

      <section className="premium-grid px-4 pb-16 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_520px]">
          <div>
            <Badge>Rule-based career assessment</Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-normal sm:text-7xl">
              AI Career Navigator
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-medium text-primary">
              Temukan arah karier terbaikmu dari data jawabanmu
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              Jawab 30 pertanyaan tentang minat, gaya belajar, komunikasi, bisnis, dan problem solving. Sistem akan mencocokkan profilmu dengan 10 jalur karier digital tanpa API AI berbayar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={startHref}>
                  Mulai Tes Gratis
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#contoh-hasil">Lihat Contoh Hasil</Link>
              </Button>
            </div>
          </div>

          <Card className="p-4">
            <div className="rounded-lg border border-border bg-background/70 p-4">
              <div className="flex items-center gap-2 border-b border-border pb-4">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-yellow-400" />
                <span className="size-3 rounded-full bg-green-400" />
                <span className="ml-auto text-xs text-muted-foreground">navigator/result</span>
              </div>
              <div className="py-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Compass className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">Top match</p>
                    <h2 className="text-2xl font-semibold">Product Manager</h2>
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                  {[
                    ["Product Manager", "91%"],
                    ["Business Analyst", "84%"],
                    ["Data Analyst", "78%"],
                  ].map(([name, value]) => (
                    <div key={name}>
                      <div className="flex justify-between text-sm">
                        <span>{name}</span>
                        <span className="text-primary">{value}</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full rounded-full bg-primary" style={{ width: value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {["Roadmap", "Portfolio", "Jurusan"].map((item) => (
                  <div className="rounded-md border border-border bg-secondary/40 p-3" key={item}>
                    <CheckCircle2 className="size-4 text-[#16a34a]" />
                    <p className="mt-4 text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[360px_1fr]">
          <div>
            <h2 className="text-3xl font-semibold">Masalah yang sering terjadi</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Banyak pelajar dan career switcher memilih karier dari tren, bukan dari kecocokan pola kerja dan minat.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {["Bingung memilih jurusan atau skill pertama", "Terlalu banyak roadmap di internet", "Tidak tahu proyek portofolio yang relevan"].map((item) => (
              <Card className="p-5" key={item}>
                <p className="text-sm leading-6 text-muted-foreground">{item}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/25 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold">Cara kerjanya</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { icon: BrainCircuit, title: "Jawab asesmen", text: "30 pertanyaan skala 1-5 dan pilihan ganda dalam Bahasa Indonesia." },
              { icon: BarChart3, title: "Skor dihitung", text: "Setiap jawaban memberi poin ke jalur karier yang relevan." },
              { icon: Route, title: "Ikuti rekomendasi", text: "Dapatkan top 3 karier, skill, roadmap, proyek, job title, dan jurusan." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="size-7 text-primary" />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold">Fitur utama</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: LineChart, title: "Top 3 career match", text: "Persentase kecocokan untuk 10 karier digital." },
              { icon: FileText, title: "Laporan personal", text: "Ringkasan kekuatan dan area pengembangan." },
              { icon: GraduationCap, title: "Roadmap belajar", text: "Arah 3 bulan dan 6 bulan yang realistis." },
              { icon: ShieldCheck, title: "Tanpa paid AI API", text: "MVP deterministik, siap diintegrasikan AI nanti." },
            ].map(({ icon: Icon, title, text }) => (
              <Card className="p-5" key={title}>
                <Icon className="size-6 text-primary" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contoh-hasil" className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <Card className="p-8">
            <Badge variant="success">Contoh hasil</Badge>
            <h2 className="mt-5 text-3xl font-semibold">Data Analyst cocok untuk profil analitis.</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Kekuatan utama: Data & analisis, problem solving, gaya belajar berbasis proyek. Area pengembangan: komunikasi insight dan storytelling.
            </p>
          </Card>
          <Card className="p-8">
            <Sparkles className="size-7 text-primary" />
            <h2 className="mt-5 text-3xl font-semibold">Siap menemukan arah kariermu?</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Tes ini bukan penentu mutlak, tetapi kompas awal untuk memilih skill, proyek, dan jurusan dengan lebih sadar.
            </p>
            <Button asChild className="mt-6">
              <Link href={startHref}>Mulai Tes Gratis</Link>
            </Button>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  );
}
