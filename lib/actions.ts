"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formString, validateEmail, validatePassword } from "@/lib/validations";

export type ActionState = {
  error?: string;
  success?: string;
  resultId?: string;
};

function firstInvalid(...checks: { ok: boolean; message?: string }[]) {
  return checks.find((check) => !check.ok)?.message;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return { supabase, user };
}

export async function signUpAction(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const email = formString(formData, "email");
  const password = formString(formData, "password");
  const confirmPassword = formString(formData, "confirmPassword");
  const validationError = firstInvalid(validateEmail(email), validatePassword(password));

  if (validationError) return { error: validationError };
  if (password !== confirmPassword) return { error: "Konfirmasi password belum sama." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({ email, password });

  if (error) return { error: error.message };

  redirect("/dashboard");
}

export async function signInAction(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const email = formString(formData, "email");
  const password = formString(formData, "password");
  const validationError = firstInvalid(validateEmail(email), validatePassword(password));

  if (validationError) return { error: validationError };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: "Email atau password tidak cocok." };

  redirect("/dashboard");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function saveAssessmentResultAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, user } = await requireUser();
  const answers = formString(formData, "answers");
  const scores = formString(formData, "scores");
  const topCareers = formString(formData, "topCareers");

  if (!answers || !scores || !topCareers) {
    return { error: "Data hasil belum lengkap. Coba ulangi tes." };
  }

  let payload;
  try {
    payload = {
      user_id: user.id,
      answers: JSON.parse(answers),
      scores: JSON.parse(scores),
      top_careers: JSON.parse(topCareers),
    };
  } catch {
    return { error: "Format data hasil tidak valid." };
  }

  const { data, error } = await supabase
    .from("assessment_results")
    .insert(payload)
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/history");
  return { success: "Hasil berhasil disimpan.", resultId: data.id };
}
