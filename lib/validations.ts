export type ValidationResult = {
  ok: boolean;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateEmail(email: string): ValidationResult {
  if (!email.trim()) return { ok: false, message: "Email wajib diisi." };
  if (!emailPattern.test(email)) return { ok: false, message: "Masukkan format email yang valid." };
  return { ok: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) return { ok: false, message: "Password wajib diisi." };
  if (password.length < 6) return { ok: false, message: "Password minimal 6 karakter." };
  return { ok: true };
}

export function validateRequired(value: string, label: string): ValidationResult {
  if (!value.trim()) return { ok: false, message: `${label} is required.` };
  return { ok: true };
}

export function validateSlug(slug: string): ValidationResult {
  if (!slug.trim()) return { ok: false, message: "Slug is required." };
  if (slug !== slug.toLowerCase()) return { ok: false, message: "Slug must be lowercase." };
  if (slug.includes(" ")) return { ok: false, message: "Slug cannot contain spaces." };
  if (!slugPattern.test(slug)) {
    return { ok: false, message: "Slug can only use lowercase letters, numbers, and hyphens." };
  }
  return { ok: true };
}

export function formString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}
