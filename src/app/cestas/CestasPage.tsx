"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { useCart } from "@/context/CartContext";
import { ArrowRight, Heart, Leaf, Wine, Utensils, Gift, Check, Truck, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface Basket {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  type: "INDIVIDUAL" | "DUO" | "CUSTOM";
  price: number;
  compareAtPrice: number | null;
  image: string | null;
  isActive: boolean;
  isFeatured: boolean;
  compositionNote: string | null;
  items: BasketItem[];
}

interface BasketItem {
  id: string;
  quantity: number;
  notes: string | null;
  basketId?: string;
  productId?: string;
  product?: {
    id: string;
    name: string;
    images: { url: string }[];
  };
}

const compositionNote = "Cada cesta é preparada especialmente por nós, com uma seleção cuidadosa de produtos. Nossa composição pode variar conforme a disponibilidade, sempre preservando a qualidade e a experiência proposta.";

const typeIcons = {
  INDIVIDUAL: Leaf,
  DUO: Wine,
  CUSTOM: Gift,
};

const typeLabels = {
  INDIVIDUAL: "Individual",
  DUO: "Para Dois",
  CUSTOM: "Personalizada",
};

export function CestasPage() {
  const [baskets, setBaskets] = useState<Basket[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    fetchBaskets();
  }, []);

  const fetchBaskets = async () => {
    try {
      const res = await fetch("/api/baskets");
      const data = await res.json();
      setBaskets(data.filter((b: Basket) => b.isActive));
      setLoading(false);
    } catch (error) {
      console.error("Error fetching baskets:", error);
      setLoading(false);
    }
  };

  const handleAddToCart = (basket: Basket) => {
    addItem({
      type: "basket",
      basket,
      quantity: 1,
      price: basket.price,
      name: basket.name,
      image: basket.image,
    });
  };

  const individualBaskets = baskets.filter((b) => b.type === "INDIVIDUAL");
  const duoBaskets = baskets.filter((b) => b.type === "DUO");
  const customBaskets = baskets.filter((b) => b.type === "CUSTOM");

  return (
    <div className="min-h-screen">
      <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden" aria-labelledby="cestas-title">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/cestas-hero.jpg"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee/90 via-coffee/70 to-coffee/40" />
        </div>
        <div className="relative z-10 container-brand px-4">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-caramel bg-cream/90 backdrop-blur-sm rounded-full border border-caramel/30">
              Montadas Artesanalmente
            </span>
            <h1 id="cestas-title" className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight mb-6">
              Cestas <span className="font-accent text-caramel">Gourmet</span>
            </h1>
            <p className="text-lg sm:text-xl text-cream/90 leading-relaxed mb-8">
              Experiências gastronômicas completas, montadas com carinho para presentear ou se presentear.
            </p>
            <Link href="#custom-basket" className="inline-flex items-center gap-2 text-caramel font-medium hover:text-white transition-colors">
              Quero montar a minha <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-py bg-cream" aria-labelledby="composition-title">
        <div className="container-brand">
          <Card variant="outlined" padding="lg" className="border-primary/30 bg-white/50 backdrop-blur-sm">
            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                <Heart className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h2 id="composition-title" className="font-serif text-2xl font-medium mb-2">
                  Composição Artesanal
                </h2>
                <p className="text-text-muted">{compositionNote}</p>
              </div>
              <div className="flex items-center gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-primary" /> Qualidade garantida</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-primary" /> Substituições comunicadas</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-primary" /> Embalagem para presente</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {individualBaskets.length > 0 && (
        <section className="section-py" aria-labelledby="individual-title">
          <div className="container-brand">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 id="individual-title" className="font-serif text-3xl sm:text-4xl font-medium">
                    Cestas Individuais
                  </h2>
                  <p className="text-text-muted">Uma experiência gastronômica para uma pessoa</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {individualBaskets.map((basket) => (
                <BasketCard key={basket.id} basket={basket} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>
        </section>
      )}

      {duoBaskets.length > 0 && (
        <section className="section-py bg-white" aria-labelledby="duo-title">
          <div className="container-brand">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Wine className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h2 id="duo-title" className="font-serif text-3xl sm:text-4xl font-medium">
                    Cestas a Dois
                  </h2>
                  <p className="text-text-muted">Experiências para compartilhar momentos especiais</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {duoBaskets.map((basket) => (
                <BasketCard key={basket.id} basket={basket} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="custom-basket" className="section-py" aria-labelledby="custom-title">
        <div className="container-brand">
          <Card variant="elevated" padding="lg" className="bg-gradient-brand text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-caramel/20 rounded-full blur-3xl" />
            <CardContent className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left max-w-2xl">
                <h2 id="custom-title" className="font-serif text-3xl sm:text-4xl font-medium mb-4">
                  Monte Sua Cesta
                </h2>
                <p className="text-cream mb-6 text-lg">
                  Escolha os produtos que deseja e nós montamos uma cesta personalizada para você ou para presentear alguém especial.
                </p>
                <Link
                  href="/cestas/monte-sua"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-medium rounded-xl hover:bg-cream transition-colors"
                >
                  Começar agora
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="flex items-center justify-center gap-8 text-cream/80">
                <div className="flex flex-col items-center gap-2">
                  <Utensils className="w-8 h-8" />
                  <span className="text-sm">Escolha os produtos</span>
                </div>
                <ArrowRight className="w-6 h-6" />
                <div className="flex flex-col items-center gap-2">
                  <Gift className="w-8 h-8" />
                  <span className="text-sm">Nós montamos</span>
                </div>
                <ArrowRight className="w-6 h-6" />
                <div className="flex flex-col items-center gap-2">
                  <Truck className="w-8 h-8" />
                  <span className="text-sm">Entregamos</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-py bg-white" aria-labelledby="benefits-title">
        <div className="container-brand">
          <h2 id="benefits-title" className="font-serif text-3xl sm:text-4xl font-medium text-center mb-12">
            Por que escolher nossas cestas?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BenefitCard icon={Heart} title="Montadas com Carinho" description="Cada cesta é preparada artesanalmente por nossa equipe, com atenção a cada detalhe." />
            <BenefitCard icon={Shield} title="Qualidade Garantida" description="Produtos selecionados de fornecedores confiáveis e marcas premium." />
            <BenefitCard icon={Truck} title="Entrega Cuidadosa" description="Embalagem especial para presente e entrega com segurança na porta." />
          </div>
        </div>
      </section>
    </div>
  );
}

function BasketCard({ basket, onAddToCart }: { basket: Basket; onAddToCart: (basket: Basket) => void }) {
  const Icon = typeIcons[basket.type as keyof typeof typeIcons];
  const typeLabel = typeLabels[basket.type as keyof typeof typeLabels];

  return (
    <Card variant="elevated" padding="none" className="overflow-hidden h-full flex flex-col group">
      <div className="relative aspect-square overflow-hidden">
        {basket.image ? (
          <Image
            src={basket.image}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-cream">
            <Icon className="w-16 h-16 text-primary/30" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-primary text-xs font-medium rounded-full">
            {typeLabel}
          </span>
        </div>
        {basket.isFeatured && (
          <span className="absolute top-3 right-3 px-2 py-1 bg-caramel/90 text-white text-xs font-medium rounded-full">
            Destaque
          </span>
        )}
      </div>
      <CardContent className="p-5 space-y-3 flex-1 flex flex-col">
        <h3 className="font-serif text-xl font-medium group-hover:text-primary transition-colors">{basket.name}</h3>
        {basket.shortDescription && (
          <p className="text-text-muted text-sm line-clamp-2">{basket.shortDescription}</p>
        )}
        <div className="flex items-center gap-2 text-sm text-text-muted mb-2">
          <Icon className="w-4 h-4" />
          <span>{basket.items?.length || 0} itens selecionados</span>
        </div>
        {basket.items && basket.items.length > 0 && (
          <details className="group" aria-expanded={false}>
            <summary className="flex items-center justify-between text-sm text-text-muted cursor-pointer hover:text-primary transition-colors">
              <span>Ver composição</span>
              <svg className="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="mt-3 space-y-2 pt-3 border-t border-border">
              {basket.items.slice(0, 5).map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-cream flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {item.product?.images[0] ? (
                      <Image src={item.product?.images[0].url} alt="" fill className="object-cover" sizes="32px" />
                    ) : (
                      <span className="text-xs">📦</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.product?.name}</p>
                    {item.notes && <p className="text-xs text-text-muted">{item.notes}</p>}
                  </div>
                  <span className="text-primary font-medium">Qtd: {item.quantity}</span>
                </div>
              ))}
              {basket.items.length > 5 && (
                <p className="text-xs text-text-muted">+ {basket.items.length - 5} item(s) adicional(is)</p>
              )}
              {basket.compositionNote && (
                <p className="text-xs text-text-muted italic mt-2">{basket.compositionNote}</p>
              )}
            </div>
          </details>
        )}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-primary text-lg">{formatPrice(basket.price)}</span>
            {basket.compareAtPrice && basket.compareAtPrice > basket.price && (
              <span className="text-sm line-through text-text-muted">{formatPrice(basket.compareAtPrice)}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(basket)}
            className="btn-primary px-4 py-2 text-sm"
            aria-label={`Adicionar ${basket.name} à sacola`}
          >
            <span className="flex items-center gap-1">Adicionar</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

function BenefitCard({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }) {
  return (
    <Card variant="outlined" padding="lg" className="text-center hover:border-primary/50 transition-colors">
      <CardContent className="space-y-4">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cream text-primary">
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-xl font-medium">{title}</h3>
        <p className="text-text-muted">{description}</p>
      </CardContent>
    </Card>
  );
}