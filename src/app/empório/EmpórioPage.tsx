"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { ChevronRight, Filter, X, Grid, List } from "lucide-react";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  featured: boolean;
  _count: { products: number };
  children?: Category[];
}

export function EmpórioPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 12, totalPages: 1 });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories?parentOnly=true");
      const data = await res.json();
      setCategories(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setLoading(false);
    }
  };

  const fetchProducts = async (categorySlug?: string, page = 1) => {
    setProductsLoading(true);
    try {
      const params = new URLSearchParams({
        limit: "12",
        page: page.toString(),
      });
      if (categorySlug) params.set("category", categorySlug);

      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setProductsLoading(false);
    }
  };

  const handleCategoryClick = (slug: string | null) => {
    setSelectedCategory(slug);
    setPagination((prev) => ({ ...prev, page: 1 }));
    fetchProducts(slug || undefined, 1);
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden" aria-labelledby="empório-title">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/emporio-hero.jpg"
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
              Seleção Criteriosa
            </span>
            <h1 id="empório-title" className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight mb-6">
              Nosso <span className="font-accent text-caramel">Empório</span>
            </h1>
            <p className="text-lg sm:text-xl text-cream/90 leading-relaxed">
              Produtos selecionados com carinho de produtores artesanais e marcas premium.
              Cada item conta uma história de sabor e tradição.
            </p>
          </div>
        </div>
      </section>

      <section className="section-py bg-white" aria-labelledby="categories-title">
        <div className="container-brand">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="categories-title" className="font-serif text-3xl sm:text-4xl font-medium">
                Categorias
              </h2>
              <p className="text-text-muted mt-1">Explore por tipo de produto</p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6" aria-busy="true">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-square rounded-2xl bg-cream animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categoria/${category.slug}`}
                  className={cn(
                    "relative aspect-square rounded-2xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                    selectedCategory === category.slug && "ring-2 ring-primary"
                  )}
                  aria-label={category.name}
                  aria-current={selectedCategory === category.slug ? "true" : undefined}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee/80 via-coffee/20 to-transparent z-10" />
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-cream">
                      <span className="text-4xl">🏷️</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-center">
                    <h3 className="font-serif text-lg font-medium text-white mb-1">{category.name}</h3>
                    <span className="text-cream/80 text-sm">{category._count.products} produtos</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-py" aria-labelledby="products-title">
        <div className="container-brand">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="products-title" className="font-serif text-3xl sm:text-4xl font-medium">
                {selectedCategory
                  ? categories.find((c) => c.slug === selectedCategory)?.name || "Produtos"
                  : "Todos os Produtos"}
              </h2>
              <p className="text-text-muted mt-1">
                {pagination.total} produto{pagination.total !== 1 ? "s" : ""} encontrado{pagination.total !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "primary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                aria-label="Visualização em grade"
                aria-pressed={viewMode === "grid"}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "primary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                aria-label="Visualização em lista"
                aria-pressed={viewMode === "list"}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" aria-busy="true">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="aspect-square rounded-2xl bg-cream animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-medium mb-2">Nenhum produto encontrado</h3>
              <p className="text-text-muted mb-6">
                {selectedCategory
                  ? "Esta categoria ainda não possui produtos cadastrados."
                  : "Nenhum produto cadastrado no momento."}
              </p>
              {selectedCategory && (
                <Button variant="outline" onClick={() => handleCategoryClick(null)}>
                  Ver todas as categorias
                </Button>
              )}
            </div>
          ) : (
            <>
              <ProductGrid
                products={products}
                variant={viewMode === "list" ? "compact" : "default"}
                columns={viewMode === "list" ? { base: 1 } : { base: 1, sm: 2, md: 3, lg: 4 }}
              />

              {pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12" role="navigation" aria-label="Paginação">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchProducts(selectedCategory || undefined, pagination.page - 1)}
                    disabled={pagination.page === 1}
                    aria-label="Página anterior"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                  </Button>
                  <span className="px-4 text-text-muted" aria-current="page">
                    Página {pagination.page} de {pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchProducts(selectedCategory || undefined, pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages}
                    aria-label="Próxima página"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}