import { careerDatabase } from "@/data/careerDatabase";
import type { AssessmentResult } from "@/types/career";
import { CareerMatchCard } from "@/components/CareerMatchCard";
import { RoadmapCard } from "@/components/RoadmapCard";
import { Card } from "@/components/ui/card";

type ResultSummaryProps = {
  result: AssessmentResult;
};

export function ResultSummary({ result }: ResultSummaryProps) {
  const primaryCareer = careerDatabase[result.topCareers[0].id];

  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-3">
        {result.topCareers.map((career, index) => (
          <CareerMatchCard key={career.id} match={career} rank={index + 1} />
        ))}
      </div>

      <Card className="p-6">
        <h2 className="text-2xl font-semibold">Ringkasan hasil</h2>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-muted-foreground">{result.report}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <SummaryBlock title="Kekuatan utama" items={result.strengths} />
          <SummaryBlock title="Area pengembangan" items={result.weaknesses} />
          <SummaryBlock title="Skill disarankan" items={result.recommendedSkills.slice(0, 5)} />
        </div>
      </Card>

      <RoadmapCard careerId={primaryCareer.id} />

      <div className="grid gap-5 lg:grid-cols-3">
        <InfoCard title="Ide proyek portofolio" items={primaryCareer.portfolioIdeas} />
        <InfoCard title="Keyword posisi kerja" items={primaryCareer.jobTitleKeywords} />
        <InfoCard title="Arah jurusan kuliah" items={primaryCareer.recommendedMajors} />
      </div>
    </div>
  );
}

function SummaryBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/40 p-4">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-md bg-background px-2.5 py-1 text-xs text-muted-foreground">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="p-5">
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Card>
  );
}
