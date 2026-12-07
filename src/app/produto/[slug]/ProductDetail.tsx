"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatPrice, getWhatsAppUrl } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { brand } from "@/lib/brand";
import { ArrowLeft, Heart, Share2, Truck, Shield, MapPin, CheckCircle, Star, StarHalf, StarOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category, Brand, ProductImage } from "@/types";

interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  shortDescription?: string | null;
  price: number | null;
  compareAtPrice?: number | null;
  weight?: string | null;
  volume?: string | null;
  origin?: string | null;
  ingredients?: string | null;
  sku?: string | null;
  barcode?: string | null;
  isActive?: boolean;
  isFeatured?: boolean;
  showWithoutPrice?: boolean;
  category?: Category | { id: string; name: string; slug: string } | null;
  brand?: Brand | { id: string; name: string; slug: string } | null;
  images: ProductImage[] | { url: string; alt?: string | null; id?: string }[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export function ProductDetail({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/${slug}`);
      if (!res.ok) {
        window.location.href = "/404";
        return;
      }
      const data = await res.json();
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product:", error);
      window.location.href = "/404";
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-16 lg:py-24" aria-busy="true">
        <div className="container-brand">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="aspect-square rounded-2xl bg-cream animate-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-cream rounded w-1/3 animate-pulse" />
              <div className="h-10 bg-cream rounded w-2/3 animate-pulse" />
              <div className="h-6 bg-cream rounded w-1/4 animate-pulse" />
              <div className="h-32 bg-cream rounded animate-pulse" />
              <div className="h-16 bg-cream rounded animate-pulse" />
            </div>
          </div>
          <div className="mt-8 h-64 bg-cream rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!product || !product.isActive) {
    return (
      <div className="min-h-screen py-16 lg:py-24">
        <div className="container-brand text-center">
          <h1 className="font-serif text-3xl font-medium mb-4">Produto não encontrado</h1>
          <p className="text-text-muted mb-8">Este produto não existe ou não está mais disponível.</p>
          <Link href="/empório">
            <Button variant="primary">Voltar ao Empório</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      type: "product",
      product,
      quantity,
      price: product.price || 0,
      name: product.name,
      image: product.images[0]?.url || null,
    });
  };

  const handleWhatsAppOrder = () => {
    if (!product.price) return;
    let message = `Olá! Gostaria de pedir o produto *${product.name}* no ${brand.name}:\n\n`;
    message += `Quantidade: ${quantity}\n`;
    message += `Preço unitário: ${formatPrice(product.price)}\n`;
    message += `Total: ${formatPrice(product.price * quantity)}\n\n`;
    message += `Gostaria de finalizar via WhatsApp.`;
    window.open(getWhatsAppUrl(message), "_blank");
  };

  const primaryImage = product.images[selectedImage]?.url;

  return (
    <div className="min-h-screen py-8 lg:py-16">
      <div className="container-brand">
        <Link
          href="/empório"
          className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao Empório
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white">
              {primaryImage ? (
                <Image
                  src={primaryImage}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-cream text-text-muted">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              {product.isFeatured && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-white text-sm font-medium rounded-full">
                  Destaque
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2" role="list" aria-label="Imagens do produto">
                {product.images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all",
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-primary/50"
                    )}
                    aria-label={`Imagem ${index + 1}`}
                    aria-current={selectedImage === index ? "true" : undefined}
                  >
                    <Image
                      src={image.url}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {product.category && (
              <Link href={`/categoria/${product.category.slug}`} className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                {product.category.name}
              </Link>
            )}

            <h1 className="font-serif text-3xl sm:text-4xl font-medium">{product.name}</h1>

            {product.brand && (
              <Link href={`/marca/${product.brand.slug}`} className="text-text-muted hover:text-primary transition-colors">
                {product.brand.name}
              </Link>
            )}

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-caramel fill-current" />
                ))}
              </div>
              <span className="text-sm text-text-muted">(0 avaliações)</span>
            </div>

            <div className="flex items-baseline gap-4 pt-4 border-t border-border">
              {product.price !== null ? (
                <>
                  <span className="text-3xl font-semibold text-primary">{formatPrice(product.price)}</span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <span className="text-xl line-through text-text-muted">{formatPrice(product.compareAtPrice)}</span>
                  )}
                </>
              ) : (
                <span className="text-xl text-text-muted">Consulte disponibilidade</span>
              )}
              {product.showWithoutPrice && !product.price && (
                <span className="px-3 py-1 bg-coffee/10 text-coffee text-sm font-medium rounded-full">
                  Sob consulta
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <label className="text-sm font-medium">Quantidade:</label>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-cream hover:bg-border transition-colors"
                  aria-label="Diminuir quantidade"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max="99"
                  className="w-16 text-center border-x border-border bg-white focus:outline-none"
                  aria-label="Quantidade"
                />
                <button
                  onClick={() => setQuantity(Math.min(99, quantity + 1))}
                  className="px-4 py-2 bg-cream hover:bg-border transition-colors"
                  aria-label="Aumentar quantidade"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              {product.price !== null && (
                <>
                  <Button onClick={handleAddToCart} className="flex-1 py-4" size="lg">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Adicionar à Sacola
                  </Button>
                  <Button variant="secondary" onClick={handleWhatsAppOrder} className="flex-1 py-4" size="lg">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.245-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.428 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.373.154.57.075.823-.113.246-.188.458-.447.598-.734.246-.579.42-.446.7-.224.28.223.347.578.149.935-.08.15-.247.297-.447.371-.198.074-.579.05-.792-.113-.297-.149-1.134-.89-2.003-2.21-.878-1.33-1.17-1.71-1.25-1.886-.112-.187-.24-.19-.312-.19-.15 0-.358.075-.57.187-.198.1-.497.31-.734.613-.332.332-.56.89-.56 1.546 0 1.113.792 2.245 1.61 2.837.834.605 1.87.944 2.727.944.916 0 1.79-.418 2.46-1.245.792-1.04 1.48-2.07 1.666-2.502.198-.497.198-.98.074-1.218-.134-.297-.418-.371-.779-.273-.36.099-.57.198-.705.124-.113-.074-.272-.209-.497-.418-.297-.297-.654-.779-.94-1.254-.28-.471-.579-.878-.813-1.307-.273-.457-.578-.803-.679-1.002-.112-.223-.209-.332-.333-.446-.134-.125-.27-.297-.497-.471-.198-.198-.497-.488-.669-.653-.198-.232-.488-.446-.849-.613-.36-.149-.546-.36-.755-.446-.209-.1-.408-.174-.654-.224-.418-.074-.755-.04-.992.113-.25.198-.51.52-.72.94-.332.612-.669.945-1.107 1.031-.125.025-.24.04-.357.04-.223 0-.47-.066-.705-.188-.232-.112-.48-.223-.72-.36-.418-.224-.72-.224-1.076-.075-.371.149-.883.57-1.282.47-.52 1.065-1.053 1.435-1.52.357-.497.53-1.04.48-1.435-.036-.418-.26-.692-.57-.917-.372-.312-.778-.51-1.245-.548-.548-.04-1.04.025-1.37.137-.57.162-1.076.457-1.37.792-.298.347-.52.778-.52 1.113 0 .417.198.692.612 1.017.408.325.654.51.823.548.162.037.298.148.48.31.187.162.497.273.94.273.69 0 1.546-.5 2.207-1.475a1.7 1.7 0 00-.113-.613c-.099-.446-.42-.92-.812-1.306-.28-.417-.587-.733-.867-.94-.224-.232-.36-.372-.598-.51-.273-.162-.778-.371-1.33-.486-.246-.04-.446-.09-.749-.09-.297 0-.57.04-.812.124-.25.1-.398.297-.57.57-.162.273-.232.47-.297.749-.099.371-.099.778-.099 1.163 0 .57.148.94.51 1.187.36.273.733.42 1.254.42.224 0 .52-.05.812-.187.297-.125.497-.36.67-.598.174-.25.297-.52.36-.812.049-.223.025-.42-.074-.558-.099-.162-.28-.37-.57-.548zM12 22c2.866 0 5.243-1.29 6.899-3.31.853-1.044 1.374-2.375 1.374-3.89 0-3.506-2.842-6.348-6.348-6.348S6.977 7.678 6.977 11.184c0 1.515.52 2.846 1.374 3.89 1.656 2.02 4.033 3.31 6.899 3.31z" />
                    </svg>
                    Pedir via WhatsApp
                  </Button>
                </>
              )}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-border text-sm text-text-muted">
              <div className="flex items-center gap-1">
                <Truck className="w-4 h-4" />
                <span>Entrega para {brand.deliveryRegions}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                <span>Pagamento na entrega</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card variant="outlined" padding="lg">
              <h2 className="font-serif text-2xl font-medium mb-4">Descrição</h2>
              <div className="prose prose-text-muted max-w-none">
                {product.description ? (
                  <p className="whitespace-pre-line">{product.description}</p>
                ) : (
                  <p className="text-text-muted">Descrição não disponível.</p>
                )}
              </div>
            </Card>

            {product.ingredients && (
              <Card variant="outlined" padding="lg">
                <h2 className="font-serif text-2xl font-medium mb-4">Ingredientes</h2>
                <p className="whitespace-pre-line">{product.ingredients}</p>
              </Card>
            )}

            <Card variant="outlined" padding="lg">
              <h2 className="font-serif text-2xl font-medium mb-4">Informações Adicionais</h2>
              <dl className="space-y-3">
                {product.weight && (
                  <div className="flex justify-between"><dt className="text-text-muted">Peso:</dt><dd className="font-medium">{product.weight}</dd></div>
                )}
                {product.volume && (
                  <div className="flex justify-between"><dt className="text-text-muted">Volume:</dt><dd className="font-medium">{product.volume}</dd></div>
                )}
                {product.origin && (
                  <div className="flex justify-between"><dt className="text-text-muted">Origem:</dt><dd className="font-medium">{product.origin}</dd></div>
                )}
                {product.sku && (
                  <div className="flex justify-between"><dt className="text-text-muted">SKU:</dt><dd className="font-medium font-mono">{product.sku}</dd></div>
                )}
              </dl>
            </Card>
          </div>

          <div className="space-y-6">
            <Card variant="elevated" padding="lg">
              <h3 className="font-serif text-xl font-medium mb-4">Entrega</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">Entrega Rápida</h4>
                    <p className="text-sm text-text-muted">{brand.deliveryInfo}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-caramel/10 flex items-center justify-center flex-shrink-0 text-caramel">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">Regiões Atendidas</h4>
                    <p className="text-sm text-text-muted">{brand.deliveryRegions}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 text-secondary">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">Pagamento Seguro</h4>
                    <p className="text-sm text-text-muted">Pague na entrega via dinheiro, cartão ou PIX</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="outlined" padding="lg">
              <h3 className="font-serif text-xl font-medium mb-4">Compartilhar</h3>
              <div className="flex gap-3">
                <button
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-cream text-text hover:bg-border transition-colors rounded-lg"
                  onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
                >
                  <Share2 className="w-5 h-5" />
                  <span>Compartilhar</span>
                </button>
                <button
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-cream text-text hover:bg-border transition-colors rounded-lg"
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v2m0 0H8M8 5v2" />
                  </svg>
                  <span>Copiar Link</span>
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}