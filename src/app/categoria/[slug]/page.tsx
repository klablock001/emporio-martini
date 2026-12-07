"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { ChevronRight, Filter, Grid, List, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  featured: boolean;
  parentId: string | null;
  children: Category[];
  _count: { products: number };
}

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
  images: { url: string }[];
  category: { id: string; name: string; slug: string };
  brand: { id: string; name: string; slug: string } | null;
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 12, totalPages: 1 });
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc" | "name-asc">("newest");

  useEffect(() => {
    fetchCategoryAndProducts();
  }, [pagination.page, sortBy]);

  const fetchCategoryAndProducts = async () => {
    setLoading(true);
    try {
      const { slug } = await params;
      const [catRes, prodRes] = await Promise.all([
        fetch(`/api/categories/${slug}`),
        fetch(`/api/products?category=${slug}&page=${pagination.page}&limit=${pagination.limit}&sortBy=${sortBy}`),
      ]);

      if (!catRes.ok) {
        window.location.href = "/404";
        return;
      }

      const catData = await catRes.json();
      setCategory(catData);

      const prodData = await prodRes.json();
      setProducts(prodData.products);
      setPagination(prodData.pagination);
    } catch (error) {
      console.error("Error fetching category:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-16 lg:py-24" aria-busy="true">
        <div className="container-brand">
          <div className="aspect-[16/9] rounded-2xl bg-cream animate-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square rounded-2xl bg-cream animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!category) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <section className="relative py-16 sm:py-24 overflow-hidden" aria-labelledby="category-title">
        <div className="absolute inset-0 z-0">
          {category.image ? (
            <Image
              src={category.image}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-olive-600 to-bordeaux-600" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-coffee/90 via-coffee/70 to-coffee/40" />
        </div>
        <div className="relative z-10 container-brand px-4">
          <Link href="/empório" className="inline-flex items-center gap-2 text-cream hover:text-caramel transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Empório
          </Link>
          <h1 id="category-title" className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight mb-4">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-lg sm:text-xl text-cream/90 max-w-2xl leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </section>

      {category.children && category.children.length > 0 && (
        <section className="section-py bg-white" aria-labelledby="subcategories-title">
          <div className="container-brand">
            <h2 id="subcategories-title" className="font-serif text-2xl font-medium mb-6">Subcategorias</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {category.children.map((child) => (
                <Link
                  key={child.id}
                  href={`/categoria/${child.slug}`}
                  className="relative aspect-square rounded-xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  {child.image ? (
                    <Image
                      src={child.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-cream">
                      <span className="text-4xl">🏷️</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee/80 via-coffee/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-10 text-center">
                    <h3 className="font-serif text-lg font-medium text-white">{child.name}</h3>
                    <span className="text-cream/80 text-sm">{child._count.products} produtos</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-py" aria-labelledby="products-title">
        <div className="container-brand">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="products-title" className="font-serif text-3xl sm:text-4xl font-medium">
                Produtos em {category.name}
              </h2>
              <p className="text-text-muted mt-1">
                {pagination.total} produto{pagination.total !== 1 ? "s" : ""} encontrado{pagination.total !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="input-base w-auto"
              >
                <option value="newest">Mais Recentes</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
                <option value="name-asc">Nome (A-Z)</option>
              </select>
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
          </div>

          {products.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-medium mb-2">Nenhum produto nesta categoria</h3>
              <p className="text-text-muted mb-6">Produtos serão exibidos aqui quando cadastrados.</p>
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
                    onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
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
                    onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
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