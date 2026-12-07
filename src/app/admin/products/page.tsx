"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { brand } from "@/lib/brand";
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  Tag,
  Star,
  StarOff,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  price: number | null;
  compareAtPrice: number | null;
  sku: string | null;
  isActive: boolean;
  isFeatured: boolean;
  showWithoutPrice: boolean;
  category: { id: string; name: string } | null;
  brand: { id: string; name: string } | null;
  images: { url: string }[];
  createdAt: string;
  updatedAt: string;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 20, totalPages: 1 });
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "createdAt", direction: "desc" });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [pagination.page, search, statusFilter, sortConfig]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        sortBy: sortConfig.key,
        sortOrder: sortConfig.direction,
      });
      if (search) params.set("search", search);
      if (statusFilter !== "all") params.set("status", statusFilter);

      const res = await fetch(`/api/admin/products?${params}`);
      const data = await res.json();
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este produto?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao excluir");
      fetchProducts();
    } catch (error) {
      alert("Erro ao excluir produto");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleActive = async (product: Product) => {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !product.isActive }),
      });
      if (!res.ok) throw new Error("Erro ao atualizar");
      fetchProducts();
    } catch (error) {
      alert("Erro ao atualizar produto");
    }
  };

  const handleToggleFeatured = async (product: Product) => {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFeatured: !product.isFeatured }),
      });
      if (!res.ok) throw new Error("Erro ao atualizar");
      fetchProducts();
    } catch (error) {
      alert("Erro ao atualizar produto");
    }
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl font-medium">Produtos</h1>
          <p className="text-text-muted mt-1">Gerencie o catálogo de produtos do empório</p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novo Produto
          </Button>
        </Link>
      </div>

      <Card variant="outlined" padding="md">
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="search"
              placeholder="Buscar produtos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base pl-10"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="input-base w-auto"
            >
              <option value="all">Todos</option>
              <option value="active">Ativos</option>
              <option value="inactive">Inativos</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="space-y-4" aria-busy="true">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-cream animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="border-b border-border">
                  {[
                    { key: "image", label: "" },
                    { key: "name", label: "Produto" },
                    { key: "category", label: "Categoria" },
                    { key: "price", label: "Preço" },
                    { key: "stock", label: "Estoque" },
                    { key: "featured", label: "Destaque" },
                    { key: "status", label: "Status" },
                    { key: "actions", label: "Ações" },
                  ].map((col) => (
                    <th
                      key={col.key}
                      className={cn(
                        "px-4 py-3 text-left text-sm font-medium text-text-muted",
                        col.key === "actions" && "text-right"
                      )}
                      onClick={() => col.key !== "image" && col.key !== "actions" && handleSort(col.key)}
                      style={{ cursor: col.key !== "image" && col.key !== "actions" ? "pointer" : "default" }}
                    >
                      <div className="flex items-center gap-1">
                        {col.label}
                        {col.key !== "image" && col.key !== "actions" && sortConfig.key === col.key && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-text-muted">
                      Nenhum produto encontrado
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id} className="hover:bg-cream/50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-white">
                          {product.images[0] ? (
                            <Image src={product.images[0].url} alt="" fill className="object-cover" sizes="56px" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-text-muted">
                              <Tag className="w-6 h-6" />
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Link href={`/admin/products/${product.id}/edit`} className="font-medium hover:text-primary transition-colors">
                          {product.name}
                        </Link>
                        <p className="text-sm text-text-muted truncate max-w-xs">{product.slug}</p>
                      </td>
                      <td className="px-4 py-4">
                        {product.category ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-cream text-text-muted text-xs rounded-full">
                            <Tag className="w-3 h-3" />
                            {product.category.name}
                          </span>
                        ) : (
                          <span className="text-text-muted text-sm">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        {product.price !== null ? (
                          <span className="font-semibold">{formatPrice(product.price)}</span>
                        ) : (
                          <span className="text-text-muted text-sm">Consulte</span>
                        )}
                        {product.compareAtPrice && product.price && product.compareAtPrice > product.price && (
                          <p className="text-xs line-through text-text-muted">{formatPrice(product.compareAtPrice)}</p>
                        )}
                      </td>
                      <td className="px-4 py-4 text-text-muted text-sm">
                        {product.sku || "—"}
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleToggleFeatured(product)}
                          className={cn(
                            "p-2 rounded-lg transition-colors",
                            product.isFeatured
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-cream text-text-muted hover:bg-primary/10 hover:text-primary"
                          )}
                          aria-label={product.isFeatured ? "Remover destaque" : "Marcar como destaque"}
                        >
                          {product.isFeatured ? <Star className="w-5 h-5 fill-current" /> : <StarOff className="w-5 h-5" />}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleToggleActive(product)}
                          className={cn(
                            "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                            product.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          )}
                        >
                          {product.isActive ? (
                            <>
                              <ToggleRight className="w-4 h-4" />
                              Ativo
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-4 h-4" />
                              Inativo
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-cream transition-colors"
                            aria-label="Editar"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/produto/${product.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-cream transition-colors"
                            aria-label="Ver na loja"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(product.id)}
                            disabled={deletingId === product.id}
                            className="p-2 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                            aria-label="Excluir"
                          >
                            {deletingId === product.id ? (
                              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-text-muted">
                Mostrando {(pagination.page - 1) * pagination.limit + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} produtos
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="px-3 text-sm text-text-muted">Página {pagination.page} de {pagination.totalPages}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}