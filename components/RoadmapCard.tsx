import { CheckCircle2 } from "lucide-react";
import { careerDatabase } from "@/data/careerDatabase";
import type { CareerId } from "@/types/career";
import { Card } from "@/components/ui/card";

type RoadmapCardProps = {
  careerId: CareerId;
};

export function RoadmapCard({ careerId }: RoadmapCardProps) {
  const career = careerDatabase[careerId];

  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold">Roadmap belajar {career.name}</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <RoadmapList title="0-3 bulan" items={career.roadmap3Months} />
        <RoadmapList title="3-6 bulan" items={career.roadmap6Months} />
      </div>
    </Card>
  );
}

function RoadmapList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-primary">{title}</h4>
      <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#16a34a]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
