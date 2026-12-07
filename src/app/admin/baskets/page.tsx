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
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  Gift,
  Heart,
  Leaf,
  Star,
  StarOff,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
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
  items: { id: string; quantity: number; product: { name: string } }[];
  createdAt: string;
  updatedAt: string;
}

export default function AdminBasketsPage() {
  const [baskets, setBaskets] = useState<Basket[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "INDIVIDUAL" | "DUO" | "CUSTOM">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 20, totalPages: 1 });
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "createdAt", direction: "desc" });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchBaskets();
  }, [pagination.page, search, typeFilter, statusFilter, sortConfig]);

  const fetchBaskets = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        sortBy: sortConfig.key,
        sortOrder: sortConfig.direction,
      });
      if (search) params.set("search", search);
      if (typeFilter !== "all") params.set("type", typeFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);

      const res = await fetch(`/api/admin/baskets?${params}`);
      const data = await res.json();
      setBaskets(data.baskets);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Error fetching baskets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta cesta?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/baskets/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao excluir");
      fetchBaskets();
    } catch (error) {
      alert("Erro ao excluir cesta");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleActive = async (basket: Basket) => {
    try {
      const res = await fetch(`/api/admin/baskets/${basket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !basket.isActive }),
      });
      if (!res.ok) throw new Error("Erro ao atualizar");
      fetchBaskets();
    } catch (error) {
      alert("Erro ao atualizar cesta");
    }
  };

  const handleToggleFeatured = async (basket: Basket) => {
    try {
      const res = await fetch(`/api/admin/baskets/${basket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFeatured: !basket.isFeatured }),
      });
      if (!res.ok) throw new Error("Erro ao atualizar");
      fetchBaskets();
    } catch (error) {
      alert("Erro ao atualizar cesta");
    }
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const typeIcons: Record<string, React.ElementType> = { INDIVIDUAL: Leaf, DUO: Heart, CUSTOM: Gift };
  const typeLabels: Record<string, string> = { INDIVIDUAL: "Individual", DUO: "Para Dois", CUSTOM: "Personalizada" };

  const renderTypeIcon = (type: string, className: string) => {
    const Icon = typeIcons[type] || Gift;
    return <Icon className={className} />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl font-medium">Cestas Gourmet</h1>
          <p className="text-text-muted mt-1">Gerencie as cestas artesanais do empório</p>
        </div>
        <Link href="/admin/baskets/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nova Cesta
          </Button>
        </Link>
      </div>

      <Card variant="outlined" padding="md">
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="search"
              placeholder="Buscar cestas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base pl-10"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="input-base w-auto"
            >
              <option value="all">Todos os tipos</option>
              <option value="INDIVIDUAL">Individual</option>
              <option value="DUO">Para Dois</option>
              <option value="CUSTOM">Personalizada</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="input-base w-auto"
            >
              <option value="all">Todos</option>
              <option value="active">Ativas</option>
              <option value="inactive">Inativas</option>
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
                    { key: "name", label: "Cesta" },
                    { key: "type", label: "Tipo" },
                    { key: "price", label: "Preço" },
                    { key: "items", label: "Itens" },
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
                {baskets.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-text-muted">
                      Nenhuma cesta encontrada
                    </td>
                  </tr>
                ) : (
                  baskets.map((basket) => (
                    <tr key={basket.id} className="hover:bg-cream/50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-white">
                          {basket.image ? (
                            <Image src={basket.image} alt="" fill className="object-cover" sizes="56px" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-text-muted">
                              {renderTypeIcon(basket.type, "w-6 h-6")}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Link href={`/admin/baskets/${basket.id}/edit`} className="font-medium hover:text-primary transition-colors">
                          {basket.name}
                        </Link>
                        <p className="text-sm text-text-muted truncate max-w-xs">{basket.slug}</p>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                          basket.type === "INDIVIDUAL" ? "bg-primary/10 text-primary" :
                          basket.type === "DUO" ? "bg-secondary/10 text-secondary" :
                          "bg-caramel/10 text-caramel"
                        }`}>
                          {renderTypeIcon(basket.type, "w-3 h-3")}
                          {typeLabels[basket.type as keyof typeof typeLabels]}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-semibold">{formatPrice(basket.price)}</span>
                        {basket.compareAtPrice && basket.compareAtPrice > basket.price && (
                          <p className="text-xs line-through text-text-muted">{formatPrice(basket.compareAtPrice)}</p>
                        )}
                      </td>
                      <td className="px-4 py-4 text-text-muted text-sm">{basket.items?.length || 0} itens</td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleToggleFeatured(basket)}
                          className={cn(
                            "p-2 rounded-lg transition-colors",
                            basket.isFeatured
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-cream text-text-muted hover:bg-primary/10 hover:text-primary"
                          )}
                          aria-label={basket.isFeatured ? "Remover destaque" : "Marcar como destaque"}
                        >
                          {basket.isFeatured ? <Star className="w-5 h-5 fill-current" /> : <StarOff className="w-5 h-5" />}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleToggleActive(basket)}
                          className={cn(
                            "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                            basket.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          )}
                        >
                          {basket.isActive ? (
                            <>
                              <ToggleRight className="w-4 h-4" />
                              Ativa
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-4 h-4" />
                              Inativa
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/baskets/${basket.id}/edit`}
                            className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-cream transition-colors"
                            aria-label="Editar"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/cestas/${basket.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-cream transition-colors"
                            aria-label="Ver na loja"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(basket.id)}
                            disabled={deletingId === basket.id}
                            className="p-2 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                            aria-label="Excluir"
                          >
                            {deletingId === basket.id ? (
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
                Mostrando {(pagination.page - 1) * pagination.limit + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} cestas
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