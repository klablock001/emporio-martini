"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { SearchIcon, MenuIcon, XIcon, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Início", href: "/" },
  { name: "Cestas", href: "/cestas" },
  { name: "Empório", href: "/empório" },
  { name: "Vinhos", href: "/vinhos" },
  { name: "Massas", href: "/massas" },
  { name: "Geleias", href: "/geleias" },
  { name: "Novidades", href: "/novidades" },
  { name: "Nossa História", href: "/nossa-historia" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const { getTotalItems, isOpen: isCartOpen, setIsOpen: setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = getTotalItems();

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-[${brand.shadows.sm}] border-b border-[${brand.colors.border}]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-8 lg:gap-12">
            <button
              className="lg:hidden p-2 text-[${brand.colors.text}] hover:text-[${brand.colors.primary}]"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={isMobileMenuOpen}
            >
              <MenuIcon size={24} />
            </button>
            <Logo size="md" />
          </div>

          <nav className="hidden lg:flex items-center gap-1 lg:gap-2" aria-label="Navegação principal">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-[${brand.borderRadius.md}]",
                  pathname === item.href
                    ? "text-[${brand.colors.primary}] bg-[${brand.colors.cream}]"
                    : "text-[${brand.colors.text}] hover:text-[${brand.colors.primary}] hover:bg-[${brand.colors.cream}]"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            <button
              className="hidden sm:flex p-2 text-[${brand.colors.text}] hover:text-[${brand.colors.primary}] transition-colors"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Buscar produtos"
            >
              <SearchIcon size={20} />
            </button>

            <button
              className="relative p-2 text-[${brand.colors.text}] hover:text-[${brand.colors.primary}] transition-colors"
              onClick={() => setCartOpen(!isCartOpen)}
              aria-label={`Carrinho de compras${totalItems > 0 ? `, ${totalItems} itens` : " vazio"}`}
              aria-expanded={isCartOpen}
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[${brand.colors.secondary}] text-white text-xs font-medium">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div className="lg:hidden pb-4 border-b border-[${brand.colors.border}] animate-slide-down">
            <form className="flex gap-2" role="search">
              <input
                type="search"
                placeholder="Buscar produtos..."
                className="flex-1 px-4 py-2 bg-[${brand.colors.cream}] border border-[${brand.colors.border}] rounded-[${brand.borderRadius.md}] text-[${brand.colors.text}] placeholder-[${brand.colors.textMuted}] focus:outline-none focus:ring-2 focus:ring-[${brand.colors.primary}]"
                autoFocus
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[${brand.colors.primary}] text-white rounded-[${brand.borderRadius.md}] font-medium"
              >
                Buscar
              </button>
            </form>
          </div>
        )}
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-[${brand.shadows.xl}] animate-slide-in">
            <div className="flex items-center justify-between p-4 border-b border-[${brand.colors.border}]">
              <Logo size="md" />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-[${brand.colors.text}] hover:text-[${brand.colors.primary}]"
                aria-label="Fechar menu"
              >
                <XIcon size={24} />
              </button>
            </div>
            <nav className="p-4 space-y-2" aria-label="Menu mobile">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "block px-4 py-3 text-base font-medium rounded-[${brand.borderRadius.md}] transition-colors",
                    pathname === item.href
                      ? "bg-[${brand.colors.cream}] text-[${brand.colors.primary}]"
                      : "text-[${brand.colors.text}] hover:bg-[${brand.colors.cream}] hover:text-[${brand.colors.primary}]"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[${brand.colors.border}]">
              <button
                className="w-full py-3 bg-[${brand.colors.accent}] text-white rounded-[${brand.borderRadius.md}] font-medium"
                onClick={() => { setIsMobileMenuOpen(false); setCartOpen(true); }}
              >
                Ver carrinho ({totalItems})
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}