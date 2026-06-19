import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Masuk | AI Career Navigator",
};

export default function LoginPage() {
  return (
    <main className="premium-grid flex min-h-screen items-center justify-center px-4 py-12">
      <AuthForm mode="login" />
    </main>
  );
}
