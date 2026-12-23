import { Suspense } from "react";
import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[75vh]" />}>
      <LoginForm />
    </Suspense>
  );
}
