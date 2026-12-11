import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { Brand } from "@/components/brand";

export default function RegisterPage() {
  return <main className="authPage"><section className="authCard"><Brand /><p className="cardKicker">CLIENT ACCOUNT</p><h1>Create your secure workspace.</h1><p>Register to manage onboarding, documents, agreements, and updates.</p><AuthForm mode="register" /><p className="authSwitch">Already registered? <Link href="/sign-in">Sign in</Link></p><Link className="authHome" href="/">Return to BNCC</Link></section></main>;
}
