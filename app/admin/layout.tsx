import { redirect } from "next/navigation";
import { currentUser } from "@/lib/server/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (process.env.AUTH_ENFORCEMENT === "true") {
    const user = await currentUser();
    if (!user) redirect("/sign-in");
    if (user.role === "CLIENT") redirect("/portal");
  }
  return children;
}
