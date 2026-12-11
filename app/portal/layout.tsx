import { redirect } from "next/navigation";
import { currentUser } from "@/lib/server/auth";

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  if (process.env.AUTH_ENFORCEMENT === "true" && !(await currentUser())) redirect("/sign-in");
  return children;
}
