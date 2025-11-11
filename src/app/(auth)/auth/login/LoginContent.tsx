"use client";
import AuthLayout from "@/components/auth/AuthLayout";
import TextField from "@/components/ui/TextField";
import PasswordField from "@/components/ui/PasswordField";
import { Button } from "@/components/ui/Button";
import { FormError, FormSuccess } from "@/components/ui/FormMessage";
import { useFormState } from "@/components/ui/Form";
import { useLoginMutation } from "@/redux/api/auth/auth.api";
import type { LoginDto } from "@/redux/types/auth/auth";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginContent() {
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
    <AuthLayout
      title="Welcome back"
      subtitle={
        <>
          Don&apos;t have an account?{" "}
          <a
            href="/auth/register"
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            Create one here
          </a>
        </>
      }
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Sign In</h2>
        <p className="text-gray-500 text-sm">
          Enter your credentials to access your account
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={form.values.email}
          onChange={(e) =>
            form.setValues((v) => ({ ...v, email: e.target.value }))
          }
        />
        <PasswordField
          label="Password"
          placeholder="Enter your password"
          value={form.values.password}
          onChange={(e) =>
            form.setValues((v) => ({ ...v, password: e.target.value }))
          }
        />
        <FormError message={form.error} />
        <FormSuccess message={form.success} />
        <Button type="submit" loading={form.loading}>
          Sign In
        </Button>
        <div className="text-center pt-2">
          <a
            className="text-blue-600 hover:text-blue-700 text-sm transition-colors"
            href="/auth/forgot-password"
          >
            Forgot your password?
          </a>
        </div>
      </form>
    </AuthLayout>
  );
}
