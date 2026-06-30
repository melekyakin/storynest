"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, useAuth } from "@clerk/nextjs";
import type { ReactNode } from "react";

interface AuthCTAProps {
  children: ReactNode;
  mode?: "sign-in" | "sign-up";
  href?: string;
}

export function AuthCTA({ children, mode = "sign-up", href = "/dashboard" }: AuthCTAProps) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return <Link href={href}>{children}</Link>;
  }

  if (mode === "sign-in") {
    return <SignInButton mode="modal">{children}</SignInButton>;
  }

  return <SignUpButton mode="modal">{children}</SignUpButton>;
}
