import type { CareerScore } from "@/types/career";

export function generateRuleBasedReport(topCareers: CareerScore[], strengths: string[], weaknesses: string[]) {
  const first = topCareers[0];
  const second = topCareers[1];

  return [
    `Berdasarkan pola jawabanmu, arah terkuat saat ini adalah ${first.name} dengan kecocokan ${first.percentage}%.`,
    second ? `Pilihan cadangan yang masih relevan adalah ${second.name}, terutama jika kamu ingin memperluas peluang belajar.` : "",
    `Kekuatan utama terlihat pada ${strengths.join(", ")}. Area yang perlu diperkuat adalah ${weaknesses.join(", ")} agar pilihan kariermu lebih matang.`,
  ]
    .filter(Boolean)
    .join(" ");

  // Future AI integration:
  // Replace or enrich this rule-based text with a provider adapter, for example:
  // const aiReport = await openai.responses.create({ model, input: structuredAssessmentContext });
  // Keep the scoring engine deterministic, then let AI generate a more personal narrative.
}
