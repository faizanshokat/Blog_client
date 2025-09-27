"use client";
import { useSearchParams, useRouter } from "next/navigation";
import AuthLayout from "@/components/auth/AuthLayout";
import RequireAnon from "@/components/auth/RequireAnon";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormMessage";
import { useFormState } from "@/components/ui/Form";
import { useResetPasswordMutation } from "@/redux/api/auth/auth.api";
import type { ResetPasswordDto } from "@/redux/types/auth/auth";

export default function ResetPasswordPage() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") || "";
  const form = useFormState<ResetPasswordDto>({ token, password: "" });
  const [resetPassword] = useResetPasswordMutation();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    form.setError(undefined);
    form.setSuccess(undefined);
    form.setLoading(true);
    try {
      if (!form.values.token) {
        form.setError("Missing token.");
        return;
      }
      if (form.values.password.length < 8) {
        form.setError("Password must be at least 8 characters.");
        return;
      }
      await resetPassword(form.values).unwrap();
      form.setSuccess("Password updated. Redirecting to sign in…");
      setTimeout(() => router.replace("/auth/login"), 1200);
    } catch (err: unknown) {
      const errorMessage =
        err &&
        typeof err === "object" &&
        "data" in err &&
        err.data &&
        typeof err.data === "object" &&
        "message" in err.data &&
        typeof err.data.message === "string"
          ? err.data.message
          : "Reset failed.";
      form.setError(errorMessage);
    } finally {
      form.setLoading(false);
    }
  };

  return (
    <RequireAnon>
      <AuthLayout title="Reset password">
        <form onSubmit={submit} className="space-y-4">
          <PasswordField
            label="New password"
            value={form.values.password}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, password: e.target.value }))
            }
          />
          <FormError message={form.error} />
          <FormSuccess message={form.success} />
          <SubmitButton type="submit" loading={form.loading}>
            Update password
          </SubmitButton>
        </form>
      </AuthLayout>
    </RequireAnon>
  );
}
