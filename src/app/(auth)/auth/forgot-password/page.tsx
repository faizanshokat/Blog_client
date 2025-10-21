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
      <AuthLayout 
        title="Reset Password" 
        subtitle={<>Remember your password? <a href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Sign in here</a></>}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password</h2>
          <p className="text-gray-600">Enter your email to receive a reset link</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-5">
          <TextField
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={form.values.email}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, email: e.target.value }))
            }
          />
          <FormError message={form.error} />
          <FormSuccess message={form.success} />
          <SubmitButton type="submit" loading={form.loading}>
            Send Reset Link
          </SubmitButton>
        </form>
      </AuthLayout>
    </RequireAnon>
  );
}
