"use client";
import { Suspense } from "react";
import { LoginContent } from "@/app/(auth)/auth/login/LoginContent";
import AuthLayout from "@/components/auth/AuthLayout";
import RequireAnon from "@/components/auth/RequireAnon";

export default function LoginPage() {
  return (
    <RequireAnon>
      <Suspense fallback={<LoginPageFallback />}>
        <LoginContent />
      </Suspense>
    </RequireAnon>
  );
}


function LoginPageFallback() {
  return (
    <AuthLayout title="Sign in">
      <div className="space-y-4">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        </div>
      </div>
    </AuthLayout>
  );
}
