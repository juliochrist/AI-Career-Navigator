import { careerDatabase } from "@/data/careerDatabase";
import { assessmentQuestions } from "@/data/questions";
import { generateRuleBasedReport } from "@/services/aiReportService";
import { careerIds, type AssessmentAnswers, type AssessmentCategory, type AssessmentResult, type CareerId } from "@/types/career";

const categoryLabels: AssessmentCategory[] = [
  "Minat teknologi",
  "Data & analisis",
  "Kreativitas",
  "Komunikasi",
  "Bisnis",
  "Problem solving",
  "Gaya kerja",
  "Gaya belajar",
];

function emptyCareerMap() {
  return Object.fromEntries(careerIds.map((id) => [id, 0])) as Record<CareerId, number>;
}

function addWeights(target: Record<CareerId, number>, weights: Partial<Record<CareerId, number>>, multiplier = 1) {
  for (const [careerId, score] of Object.entries(weights) as [CareerId, number][]) {
    target[careerId] += score * multiplier;
  }
}

export function calculateAssessmentResult(answers: AssessmentAnswers): AssessmentResult {
  const scores = emptyCareerMap();
  const maxScores = emptyCareerMap();
  const categoryScores = Object.fromEntries(categoryLabels.map((label) => [label, 0])) as Record<AssessmentCategory, number>;
  const categoryMax = Object.fromEntries(categoryLabels.map((label) => [label, 0])) as Record<AssessmentCategory, number>;

  for (const question of assessmentQuestions) {
    if (question.type === "scale") {
      const value = Number(answers[question.id] ?? 0);
      addWeights(scores, question.weights, value);
      addWeights(maxScores, question.weights, 5);
      categoryScores[question.category] += value;
      categoryMax[question.category] += 5;
    } else {
      const selected = question.options.find((option) => option.value === answers[question.id]);
      if (selected) addWeights(scores, selected.weights, 5);
      for (const careerId of careerIds) {
        const bestWeight = Math.max(...question.options.map((option) => option.weights[careerId] ?? 0));
        maxScores[careerId] += bestWeight * 5;
      }
      categoryScores[question.category] += selected ? 5 : 0;
      categoryMax[question.category] += 5;
    }
  }

  const topCareers = careerIds
    .map((id) => ({
      id,
      name: careerDatabase[id].name,
      score: Math.round(scores[id]),
      maxScore: Math.max(maxScores[id], 1),
      percentage: Math.min(99, Math.round((scores[id] / Math.max(maxScores[id], 1)) * 100)),
    }))
    .sort((a, b) => b.percentage - a.percentage || b.score - a.score)
    .slice(0, 3);

  const rankedCategories = categoryLabels
    .map((category) => ({
      category,
      percentage: Math.round((categoryScores[category] / Math.max(categoryMax[category], 1)) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);

  const strengths = rankedCategories.slice(0, 3).map((item) => item.category);
  const weaknesses = rankedCategories.slice(-3).reverse().map((item) => item.category);
  const recommendedSkills = Array.from(new Set(topCareers.flatMap((career) => careerDatabase[career.id].keySkills))).slice(0, 8);

  return {
    answers,
    scores,
    maxScores,
    topCareers,
    strengths,
    weaknesses,
    recommendedSkills,
    report: generateRuleBasedReport(topCareers, strengths, weaknesses),
  };
}
