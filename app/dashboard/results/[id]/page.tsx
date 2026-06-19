import Link from "next/link";
import { redirect } from "next/navigation";
import { calculateAssessmentResult } from "@/services/scoringService";
import type { AssessmentAnswers } from "@/types/career";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ResultSummary } from "@/components/ResultSummary";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

type ResultDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ResultDetailPage({ params }: ResultDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: savedResult } = await supabase
    .from("assessment_results")
    .select("answers, created_at")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!savedResult) redirect("/dashboard/history");

  const result = calculateAssessmentResult(savedResult.answers as AssessmentAnswers);

  return (
    <DashboardLayout>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-primary">
            Disimpan {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(savedResult.created_at))}
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Detail hasil asesmen</h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="secondary">
            <Link href="/dashboard/history">Riwayat</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/assessment">Ulangi Tes</Link>
          </Button>
        </div>
      </div>
      <ResultSummary result={result} />
    </DashboardLayout>
  );
}
