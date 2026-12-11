"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(values) });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) { setError(payload.error || "Unable to continue"); return; }
    router.push(payload.user.role === "ADMIN" || payload.user.role === "CONSULTANT" ? "/admin" : "/portal");
    router.refresh();
  }

  return <form className="authForm" onSubmit={submit}>
    {mode === "register" && <div className="authNames"><label>First name<input name="firstName" autoComplete="given-name" required /></label><label>Last name<input name="lastName" autoComplete="family-name" required /></label></div>}
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    {mode === "register" && <label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" /></label>}
    <label>Password<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={mode === "register" ? 12 : undefined} required /></label>
    {mode === "register" && <p className="authHint">Use at least 12 characters. Your password is salted and hashed before it is stored.</p>}
    {error && <p className="authError" role="alert">{error}</p>}
    <button className="button buttonGold" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
  </form>;
}
