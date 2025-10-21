"use client";
import AuthLayout from "@/components/auth/AuthLayout";
import RequireAnon from "@/components/auth/RequireAnon";
import TextField from "@/components/ui/TextField";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormMessage";
import { useFormState } from "@/components/ui/Form";
import { useRegisterMutation } from "@/redux/api/auth/auth.api";
import type { RegisterDto } from "@/redux/types/auth/auth";

export default function RegisterPage() {
  const form = useFormState<RegisterDto>({
    username: "",
    email: "",
    password: "",
  });
  const [register] = useRegisterMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    form.setError(undefined);
    form.setSuccess(undefined);
    form.setLoading(true);
    try {
      if (
        !form.values.username ||
        !form.values.email ||
        form.values.password.length < 8
      ) {
        form.setError("Username, email and min 8 char password are required.");
        return;
      }
      await register(form.values).unwrap();
      form.setSuccess("Account created. You can sign in now.");
    } catch (err: unknown) {
      form.setError(
        (err as { data?: { message?: string } })?.data?.message ??
          "Registration failed."
      );
    } finally {
      form.setLoading(false);
    }
  };

  return (
    <RequireAnon>
      <AuthLayout 
        title="Join LabVerse" 
        subtitle={<>Already have an account? <a href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Sign in here</a></>}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h2>
          <p className="text-gray-600">Fill in your details to get started</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <TextField
            label="Username"
            placeholder="Enter your username"
            value={form.values.username}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, username: e.target.value }))
            }
          />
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
            placeholder="Min. 8 characters"
            value={form.values.password}
            onChange={(e) =>
              form.setValues((v) => ({ ...v, password: e.target.value }))
            }
          />
          <FormError message={form.error} />
          <FormSuccess message={form.success} />
          <SubmitButton type="submit" loading={form.loading}>
            Create Account
          </SubmitButton>
        </form>
      </AuthLayout>
    </RequireAnon>
  );
}
