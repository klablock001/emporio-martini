import { Metadata } from "next";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";
import { brand } from "@/lib/brand";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Painel Administrativo",
  description: "Gerencie produtos, cestas, pedidos e configurações do Empório Martini",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user || (session.user as any).role !== "ADMIN") {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[${brand.colors.cream}] flex">
      <AdminSidebar />
      <div className="flex-1 flex flex-col lg:pl-0">
        <header className="bg-white border-b border-[${brand.colors.border}] sticky top-0 z-40 lg:hidden">
          <div className="flex items-center justify-between h-16 px-4">
            <Link href="/admin/dashboard" className="flex items-center">
              <Logo size="md" />
            </Link>
            <span className="font-medium text-sm">Painel Admin</span>
            <div className="w-8" />
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}