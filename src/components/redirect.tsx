"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Navigates once rendered on the client; the router cannot be used during render
export default function Redirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => {
    router.push(to);
  }, [router, to]);
  return null;
}
