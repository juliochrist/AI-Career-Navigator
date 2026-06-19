import { ArrowUpRight } from "lucide-react";
import { careerDatabase } from "@/data/careerDatabase";
import type { CareerScore } from "@/types/career";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ProgressBar";

type CareerMatchCardProps = {
  match: CareerScore;
  rank: number;
};

export function CareerMatchCard({ match, rank }: CareerMatchCardProps) {
  const career = careerDatabase[match.id];

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase text-primary">Match #{rank}</span>
          <h3 className="mt-2 text-xl font-semibold">{career.name}</h3>
        </div>
        <ArrowUpRight className="size-5 text-muted-foreground" />
      </div>
      <p className="mt-3 min-h-16 text-sm leading-6 text-muted-foreground">{career.description}</p>
      <div className="mt-5">
        <ProgressBar value={match.percentage} label="Kecocokan" />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {career.keySkills.slice(0, 3).map((skill) => (
          <span key={skill} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
            {skill}
          </span>
        ))}
      </div>
    </Card>
  );
}
