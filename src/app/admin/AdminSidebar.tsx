"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Logo } from "@/components/ui/Logo";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  Gift,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Produtos", icon: Package },
  { href: "/admin/baskets", label: "Cestas", icon: Gift },
  { href: "/admin/orders", label: "Pedidos", icon: ShoppingBag },
  { href: "/admin/settings", label: "Configurações", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border border-border"
        onClick={() => setCollapsed(false)}
        aria-label="Abrir menu lateral"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-40 bg-white border-r border-[${brand.colors.border}] transition-all duration-300 ease-in-out flex flex-col",
          collapsed ? "w-20" : "w-64"
        )}
        aria-label="Navegação administrativa"
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-[${brand.colors.border}] flex items-center justify-between">
            <Link href="/admin/dashboard" className="flex items-center gap-2" aria-label="Empório Martini Admin">
              <Logo size="lg" />
            </Link>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-cream transition-colors"
              aria-label={collapsed ? "Expandir menu" : "Colapsar menu"}
            >
              {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto" role="navigation" aria-label="Menu principal">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                    isActive
                      ? "bg-[${brand.colors.primary}] text-white"
                      : "text-[${brand.colors.text}] hover:bg-[${brand.colors.cream}] hover:text-[${brand.colors.primary}]",
                    collapsed && "justify-center"
                  )}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className={cn("w-5 h-5 flex-shrink-0", isActive && "text-white")} aria-hidden="true" />
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 border-t border-[${brand.colors.border}]">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[${brand.colors.text}] hover:bg-[${brand.colors.cream}] hover:text-[${brand.colors.primary}] transition-colors",
                collapsed && "justify-center"
              )}
              title={collapsed ? "Ver loja" : undefined}
            >
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {!collapsed && <span className="font-medium">Ver Loja</span>}
            </Link>
          </div>

          <div className="p-3 border-t border-[${brand.colors.border}]">
            <button
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors",
                collapsed && "justify-center"
              )}
              title={collapsed ? "Sair" : undefined}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              {!collapsed && <span className="font-medium">Sair</span>}
            </button>
          </div>
        </div>
      </aside>

      {collapsed && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/50" onClick={() => setCollapsed(false)} aria-hidden="true" />
      )}
    </>
  );
}