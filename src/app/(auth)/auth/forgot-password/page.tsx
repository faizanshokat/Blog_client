"use client";
import AuthLayout from "@/components/auth/AuthLayout";
import RequireAnon from "@/components/auth/RequireAnon";
import TextField from "@/components/ui/TextField";
import SubmitButton from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormMessage";
import { useFormState } from "@/components/ui/Form";
import { useForgotPasswordMutation } from "@/redux/api/auth/auth.api";
import type { ForgotPasswordDto } from "@/redux/types/auth/auth";

export default function ForgotPasswordPage() {
  const form = useFormState<ForgotPasswordDto>({ email: "" });
  const [forgotPassword] = useForgotPasswordMutation();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    form.setError(undefined);
    form.setSuccess(undefined);
    form.setLoading(true);
    try {
      const res = await forgotPassword(form.values).unwrap();
      // Your backend returns { token } optionally (for dev)
      form.setSuccess(
        res?.message || "If your email exists, a reset link has been sent."
      );
    } catch (err: unknown) {
      form.setError(
        (err as { data?: { message?: string } })?.data?.message ??
          "Request failed."
      );
    } finally {
      form.setLoading(false);
    }
  };

  return (
    <RequireAnon>
      <AuthLayout title="Forgot password">
        <form onSubmit={onSubmit} className="space-y-4">
          <TextField
            label="Email"
            type="email"
            value={form.values.email}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, email: e.target.value }))
            }
          />
          <FormError message={form.error} />
          <FormSuccess message={form.success} />
          <SubmitButton type="submit" loading={form.loading}>
            Send reset link
          </SubmitButton>
        </form>
      </AuthLayout>
    </RequireAnon>
  );
}
