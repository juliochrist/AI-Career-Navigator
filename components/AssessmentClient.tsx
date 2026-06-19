"use client";

import Link from "next/link";
import { Loader2, Save, RotateCcw } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import { assessmentQuestions } from "@/data/questions";
import { calculateAssessmentResult } from "@/services/scoringService";
import { saveAssessmentResultAction } from "@/lib/actions";
import type { AssessmentAnswers, AssessmentResult } from "@/types/career";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { ResultSummary } from "@/components/ResultSummary";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AssessmentClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedId, setSavedId] = useState("");
  const [isPending, startTransition] = useTransition();

  const question = assessmentQuestions[step];
  const progress = useMemo(() => Math.round((Object.keys(answers).length / assessmentQuestions.length) * 100), [answers]);
  const canContinue = question ? answers[question.id] !== undefined : false;

  function updateAnswer(value: number | string) {
    setAnswers((current) => ({ ...current, [question.id]: value }));
  }

  function next() {
    if (!canContinue) return;
    if (step < assessmentQuestions.length - 1) {
      setStep((current) => current + 1);
      return;
    }

    setIsCalculating(true);
    window.setTimeout(() => {
      setResult(calculateAssessmentResult(answers));
      setIsCalculating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 700);
  }

  function saveResult() {
    if (!result) return;
    setSaveError("");
    const formData = new FormData();
    formData.set("answers", JSON.stringify(result.answers));
    formData.set("scores", JSON.stringify(result.scores));
    formData.set("topCareers", JSON.stringify(result.topCareers));

    startTransition(async () => {
      const response = await saveAssessmentResultAction({}, formData);
      if (response.error) setSaveError(response.error);
      if (response.resultId) setSavedId(response.resultId);
    });
  }

  if (result) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-primary">Hasil asesmen</p>
            <h1 className="mt-2 text-3xl font-semibold">Rekomendasi karier terbaikmu</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary">
              <Link href="/dashboard/assessment">
                <RotateCcw className="size-4" />
                Ulangi Tes
              </Link>
            </Button>
            <Button onClick={saveResult} disabled={isPending || Boolean(savedId)}>
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              {savedId ? "Tersimpan" : "Simpan Hasil"}
            </Button>
          </div>
        </div>
        {saveError ? <Alert>{saveError}</Alert> : null}
        {savedId ? (
          <Alert>
            Hasil tersimpan. Buka detail di <Link className="font-semibold text-primary" href={`/dashboard/results/${savedId}`}>riwayat hasil</Link>.
          </Alert>
        ) : null}
        <ResultSummary result={result} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <p className="text-sm font-medium text-primary">Tes karier gratis</p>
        <h1 className="mt-2 text-3xl font-semibold">Jawab dengan jujur, bukan dengan jawaban ideal.</h1>
        <div className="mt-6">
          <ProgressBar value={progress} label={`Pertanyaan ${step + 1} dari ${assessmentQuestions.length}`} />
        </div>
      </div>

      {isCalculating ? (
        <Card className="flex min-h-80 flex-col items-center justify-center p-8 text-center">
          <Loader2 className="size-8 animate-spin text-primary" />
          <h2 className="mt-5 text-xl font-semibold">Menghitung kecocokan karier...</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">Sistem sedang membaca pola minat, gaya kerja, dan area kemampuan dari jawabanmu.</p>
        </Card>
      ) : (
        <>
          <QuestionCard question={question} value={answers[question.id]} onChange={updateAnswer} />
          <div className="mt-6 flex items-center justify-between gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
              Kembali
            </Button>
            <Button type="button" onClick={next} disabled={!canContinue}>
              {step === assessmentQuestions.length - 1 ? "Lihat Hasil" : "Lanjut"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
