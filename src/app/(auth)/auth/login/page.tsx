"use client";
import AuthLayout from "@/components/auth/AuthLayout";
import RequireAnon from "@/components/auth/RequireAnon";
import TextField from "@/components/ui/TextField";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormMessage";
import { useFormState } from "@/components/ui/Form";
import { useLoginMutation } from "@/redux/api/auth/auth.api";
import type { LoginDto } from "@/redux/types/auth/auth";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const form = useFormState<LoginDto>({ email: "", password: "" });
  const [login] = useLoginMutation();

  const router = useRouter();
  const params = useSearchParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    form.setError(undefined);
    form.setSuccess(undefined);
    form.setLoading(true);
    try {
      if (!form.values.email || !form.values.password) {
        form.setError("Email and password are required.");
        return;
      }
      await login(form.values).unwrap();
      form.setSuccess("Logged in successfully.");
      const next = params.get("next") || "/dashboard";
      router.replace(next);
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
          : "Login failed.";
      form.setError(errorMessage);
    } finally {
      form.setLoading(false);
    }
  };

  return (
    <RequireAnon>
      <AuthLayout title="Sign in">
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={form.values.email}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, email: e.target.value }))
            }
          />
          <PasswordField
            label="Password"
            placeholder="••••••••"
            value={form.values.password}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, password: e.target.value }))
            }
          />
          <FormError message={form.error} />
          <FormSuccess message={form.success} />
          <SubmitButton type="submit" loading={form.loading}>
            Continue
          </SubmitButton>
          <div className="mt-2 text-center text-sm">
            <a
              className="text-blue-600 hover:underline"
              href="/auth/forgot-password"
            >
              Forgot password?
            </a>
          </div>
        </form>
      </AuthLayout>
    </RequireAnon>
  );
}
