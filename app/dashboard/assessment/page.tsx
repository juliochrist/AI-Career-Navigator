import { redirect } from "next/navigation";
import { AssessmentClient } from "@/components/AssessmentClient";
import { DashboardLayout } from "@/components/DashboardLayout";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

export default async function AssessmentPage() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/login");
  }

  return (
    <DashboardLayout>
      <AssessmentClient />
    </DashboardLayout>
  );
}
