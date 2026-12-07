import Link from "next/link";
import { Logo } from "./Logo";
import { Mail, MapPin, Clock, Truck, MessageSquare, Camera } from "lucide-react";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const footerLinks = {
  navegação: [
    { name: "Início", href: "/" },
    { name: "Cestas", href: "/cestas" },
    { name: "Empório", href: "/empório" },
    { name: "Nossa História", href: "/nossa-historia" },
  ],
  categorias: [
    { name: "Vinhos", href: "/vinhos" },
    { name: "Massas", href: "/massas" },
    { name: "Geleias e Conservas", href: "/geleias" },
    { name: "Azeites e Condimentos", href: "/azeites" },
    { name: "Petiscos", href: "/petiscos" },
  ],
  ajuda: [
    { name: "Como comprar", href: "/como-comprar" },
    { name: "Entregas", href: "/entregas" },
    { name: "Trocas e devoluções", href: "/trocas" },
    { name: "Contato", href: "/contato" },
  ],
  institucional: [
    { name: "Sobre nós", href: "/nossa-historia" },
    { name: "Nossa curadoria", href: "/curadoria" },
    { name: "Parceiros", href: "/parceiros" },
    { name: "Trabalhe conosco", href: "/trabalhe-conosco" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[${brand.colors.coffee}] text-[${brand.colors.cream}]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <Logo size="lg" className="mb-6" />
            <p className="text-[${brand.colors.caramel}] text-base leading-relaxed mb-6 max-w-xs">
              {brand.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-2 p-3 rounded-[${brand.borderRadius.md}] transition-all duration-200",
                  "bg-white/10 hover:bg-white/20 text-[${brand.colors.cream}]"
                )}
                aria-label="Nosso Instagram"
              >
                <Camera size={20} />
                <span className="font-medium">@empório.martini</span>
              </a>
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-2 p-3 rounded-[${brand.borderRadius.md}] transition-all duration-200",
                  "bg-white/10 hover:bg-white/20 text-[${brand.colors.cream}]"
                )}
                aria-label="WhatsApp"
              >
                <MessageSquare size={20} />
                <span className="font-medium">Fale conosco</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
              Navegação
            </h3>
            <nav aria-label="Links de navegação">
              <ul className="space-y-3">
                {footerLinks.navegação.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-[${brand.colors.accent}]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
              Categorias
            </h3>
            <nav aria-label="Links de categorias">
              <ul className="space-y-3">
                {footerLinks.categorias.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-[${brand.colors.accent}]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
              Ajuda
            </h3>
            <nav aria-label="Links de ajuda">
              <ul className="space-y-3">
                {footerLinks.ajuda.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-[${brand.colors.accent}]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-heading text-lg font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
                Informações
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-[${brand.colors.caramel}]">
                  <MapPin size={18} className="shrink-0" />
                  <span>{brand.address}</span>
                </li>
                <li className="flex items-center gap-3 text-[${brand.colors.caramel}]">
                  <Clock size={18} className="shrink-0" />
                  <span>{brand.businessHours}</span>
                </li>
                <li className="flex items-center gap-3 text-[${brand.colors.caramel}]">
                  <Mail size={18} className="shrink-0" />
                  <a href={`mailto:${brand.email}`} className="hover:text-[${brand.colors.accent}] transition-colors">
                    {brand.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-lg font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
                Entrega
              </h3>
              <p className="text-sm text-[${brand.colors.caramel}] mb-4">{brand.deliveryInfo}</p>
              <div className="flex items-center gap-3 text-sm text-[${brand.colors.caramel}]">
                <Truck size={18} className="shrink-0" />
                <span>Regiões atendidas: {brand.deliveryRegions.join(", ")}</span>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
                Newsletter
              </h3>
              <p className="text-sm text-[${brand.colors.caramel}] mb-4">
                Receba novidades, ofertas exclusivas e dicas gastronômicas.
              </p>
              <form className="flex gap-2" action="/newsletter" method="POST">
                <input
                  type="email"
                  name="email"
                  placeholder="Seu e-mail"
                  required
                  className={cn(
                    "flex-1 px-4 py-2.5 rounded-[${brand.borderRadius.md}]",
                    "bg-white/10 border border-white/20 text-[${brand.colors.cream}]",
                    "placeholder-[${brand.colors.caramel}] focus:outline-none",
                    "focus:ring-2 focus:ring-[${brand.colors.accent}] focus:border-transparent"
                  )}
                />
                <button
                  type="submit"
                  className={cn(
                    "px-4 py-2.5 bg-[${brand.colors.accent}] text-white",
                    "rounded-[${brand.borderRadius.md}] font-medium",
                    "hover:bg-[${brand.colors.caramel}] transition-colors"
                  )}
                >
                  Inscrever
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
            <p className="text-sm text-[${brand.colors.caramel}]">
              © 2025 {brand.name}. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[${brand.colors.caramel}] hover:text-[${brand.colors.accent}] transition-colors"
                aria-label="Instagram"
              >
                <Camera size={20} />
              </a>
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[${brand.colors.caramel}] hover:text-[${brand.colors.accent}] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare size={20} />
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="text-[${brand.colors.caramel}] hover:text-[${brand.colors.accent}] transition-colors"
                aria-label="E-mail"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}