"use client";
import { useSearchParams, useRouter } from "next/navigation";
import AuthLayout from "@/components/auth/AuthLayout";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormMessage";
import { useFormState } from "@/components/ui/Form";
import { useResetPasswordMutation } from "@/redux/api/auth/auth.api";
import type { ResetPasswordDto } from "@/redux/types/auth/auth";

export function ResetPasswordContent() {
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
    <AuthLayout 
      title="Reset Password" 
      subtitle={<>Remember your password? <a href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Sign in here</a></>}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Set New Password</h2>
        <p className="text-gray-600">Enter your new password below</p>
      </div>
      <form onSubmit={submit} className="space-y-5">
        <PasswordField
          label="New Password"
          placeholder="Min. 8 characters"
          value={form.values.password}
          onChange={(e) =>
            form.setValues((v) => ({ ...v, password: e.target.value }))
          }
        />
        <FormError message={form.error} />
        <FormSuccess message={form.success} />
        <SubmitButton type="submit" loading={form.loading}>
          Update Password
        </SubmitButton>
      </form>
    </AuthLayout>
  );
}
