"use client";
import { Suspense } from "react";
import { ResetPasswordContent } from "@/app/(auth)/auth/reset-password/ResetPasswordContent";
import AuthLayout from "@/components/auth/AuthLayout";
import RequireAnon from "@/components/auth/RequireAnon";

export default function ResetPasswordPage() {
  return (
    <RequireAnon>
      <Suspense fallback={<ResetPasswordPageFallback />}>
        <ResetPasswordContent />
      </Suspense>
    </RequireAnon>
  );
}

function ResetPasswordPageFallback() {
  return (
    <AuthLayout title="Reset Password">
      <div className="space-y-5">
        <div className="animate-pulse space-y-5">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        </div>
      </div>
    </AuthLayout>
  );
}
