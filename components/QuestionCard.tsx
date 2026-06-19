"use client";

import type { AssessmentQuestion } from "@/types/career";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type QuestionCardProps = {
  question: AssessmentQuestion;
  value?: number | string;
  onChange: (value: number | string) => void;
};

export function QuestionCard({ question, value, onChange }: QuestionCardProps) {
  return (
    <Card>
      <CardHeader>
        <p className="text-sm font-medium text-primary">{question.category}</p>
        <CardTitle className="text-2xl">{question.prompt}</CardTitle>
      </CardHeader>
      <CardContent>
        {question.type === "scale" ? (
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                type="button"
                onClick={() => onChange(score)}
                className={`flex h-16 flex-col items-center justify-center rounded-md border text-sm font-semibold transition ${
                  value === score
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary/60 text-foreground hover:border-primary"
                }`}
              >
                {score}
                <span className="mt-1 text-[11px] font-normal opacity-80">
                  {score === 1 ? "Rendah" : score === 5 ? "Tinggi" : ""}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid gap-3">
            {question.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange(option.value)}
                className={`rounded-md border p-4 text-left text-sm transition ${
                  value === option.value
                    ? "border-primary bg-primary/15 text-foreground"
                    : "border-border bg-secondary/50 text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
