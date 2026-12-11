import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { Brand } from "@/components/brand";

export default function SignInPage() {
  return <main className="authPage"><section className="authCard"><Brand /><p className="cardKicker">SECURE ACCESS</p><h1>Welcome back.</h1><p>Sign in to your BNCC client or staff workspace.</p><AuthForm mode="login" /><p className="authSwitch">New here? <Link href="/register">Create an account</Link></p><Link className="authHome" href="/">Return to BNCC</Link></section></main>;
}
