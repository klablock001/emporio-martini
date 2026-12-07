"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { formatPrice, formatDate } from "@/lib/utils";
import { brand } from "@/lib/brand";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  Truck,
  Package,
  MoreVertical,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCpf: string | null;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  shippingNotes: string | null;
  paymentMethod: string | null;
  paymentStatus: string;
  whatsappSent: boolean;
  items: OrderItem[];
  statusHistory: { status: string; notes: string | null; createdAt: string }[];
  createdAt: string;
  updatedAt: string;
}

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  name: string;
  product: { id: string; name: string; images: { url: string }[] } | null;
  basket: { id: string; name: string; image: string | null } | null;
}

const ORDER_STATUSES = [
  "PENDING",
  "RECEIVED",
  "PREPARING",
  "READY_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
] as const;

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Pendente",
  RECEIVED: "Recebido",
  PREPARING: "Em preparação",
  READY_FOR_DELIVERY: "Pronto p/ entrega",
  DELIVERED: "Entregue",
  CANCELLED: "Cancelado",
};

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  RECEIVED: "bg-blue-100 text-blue-800",
  PREPARING: "bg-purple-100 text-purple-800",
  READY_FOR_DELIVERY: "bg-green-100 text-green-800",
  DELIVERED: "bg-gray-100 text-gray-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | string>("all");
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 20, totalPages: 1 });
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "createdAt", direction: "desc" });
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, [pagination.page, search, statusFilter, sortConfig]);

  const fetchOrders = async () => {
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

      const res = await fetch(`/api/admin/orders?${params}`);
      const data = await res.json();
      setOrders(data.orders);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Erro ao atualizar");
      fetchOrders();
      if (selectedOrder?.id === orderId) {
        setSelectedOrder((prev) => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (error) {
      alert("Erro ao atualizar status");
    } finally {
      setUpdatingId(null);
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
          <h1 className="font-serif text-3xl lg:text-4xl font-medium">Pedidos</h1>
          <p className="text-text-muted mt-1">Gerencie os pedidos recebidos via WhatsApp</p>
        </div>
      </div>

      <Card variant="outlined" padding="md">
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="search"
              placeholder="Buscar por nº do pedido, cliente, e-mail..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base pl-10"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-base w-48"
            >
              <option value="all">Todos os status</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>{STATUS_LABELS[status]}</option>
              ))}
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
                    { key: "orderNumber", label: "Pedido" },
                    { key: "customer", label: "Cliente" },
                    { key: "date", label: "Data" },
                    { key: "total", label: "Total" },
                    { key: "status", label: "Status" },
                    { key: "actions", label: "Ações" },
                  ].map((col) => (
                    <th
                      key={col.key}
                      className={cn(
                        "px-4 py-3 text-left text-sm font-medium text-text-muted",
                        col.key === "actions" && "text-right"
                      )}
                      onClick={() => col.key !== "actions" && handleSort(col.key)}
                      style={{ cursor: col.key !== "actions" ? "pointer" : "default" }}
                    >
                      <div className="flex items-center gap-1">
                        {col.label}
                        {col.key !== "actions" && sortConfig.key === col.key && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-text-muted">
                      Nenhum pedido encontrado
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-cream/50 transition-colors">
                      <td className="px-4 py-4">
                        <Link href={`/admin/orders/${order.id}`} className="font-medium font-mono text-primary hover:underline">
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium">{order.customerName}</p>
                        <p className="text-sm text-text-muted">{order.customerPhone}</p>
                      </td>
                      <td className="px-4 py-4 text-text-muted">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-4 py-4 font-semibold">{formatPrice(order.total)}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${STATUS_COLORS[order.status]}`}>
                          {STATUS_LABELS[order.status]}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-cream transition-colors"
                            aria-label="Ver detalhes"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            disabled={updatingId === order.id}
                            className="px-2 py-1 text-sm border border-border rounded-lg bg-white text-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
                            aria-label="Alterar status"
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>{STATUS_LABELS[status]}</option>
                            ))}
                          </select>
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
                Mostrando {(pagination.page - 1) * pagination.limit + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} pedidos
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

      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}

function OrderDetailModal({ order, onClose }: { order: Order; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="order-detail-title">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-border flex items-center justify-between sticky top-0 bg-white z-10">
          <h2 id="order-detail-title" className="font-serif text-xl font-medium">Pedido {order.orderNumber}</h2>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-text transition-colors rounded-lg hover:bg-cream">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-3">Cliente</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-text-muted">Nome:</dt><dd className="font-medium">{order.customerName}</dd></div>
                <div className="flex justify-between"><dt className="text-text-muted">E-mail:</dt><dd>{order.customerEmail}</dd></div>
                <div className="flex justify-between"><dt className="text-text-muted">WhatsApp:</dt><dd>{order.customerPhone}</dd></div>
                {order.customerCpf && <div className="flex justify-between"><dt className="text-text-muted">CPF:</dt><dd>{order.customerCpf}</dd></div>}
              </dl>
            </div>
            <div>
              <h3 className="font-medium mb-3">Entrega</h3>
              <dl className="space-y-2 text-sm">
                <div><dt className="text-text-muted">Endereço:</dt><dd className="font-medium mt-1">{order.shippingAddress}</dd></div>
                <div className="flex justify-between"><dt className="text-text-muted">Cidade/UF:</dt><dd>{order.shippingCity} - {order.shippingState}</dd></div>
                <div className="flex justify-between"><dt className="text-text-muted">CEP:</dt><dd>{order.shippingZip}</dd></div>
                {order.shippingNotes && <div><dt className="text-text-muted">Observações:</dt><dd className="font-medium mt-1">{order.shippingNotes}</dd></div>}
              </dl>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">Itens do Pedido</h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 bg-cream/50 rounded-xl">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-white flex-shrink-0">
                    {item.product?.images[0] ? (
                      <Image src={item.product.images[0].url} alt="" fill className="object-cover" sizes="56px" />
                    ) : item.basket?.image ? (
                      <Image src={item.basket.image} alt="" fill className="object-cover" sizes="56px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-muted">
                        <Package className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-text-muted">Qtd: {item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <p className="font-semibold self-center">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4 space-y-2">
            <div className="flex justify-between"><span className="text-text-muted">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-text-muted">Entrega</span><span>{order.shippingCost === 0 ? "Grátis" : formatPrice(order.shippingCost)}</span></div>
            {order.discount > 0 && <div className="flex justify-between text-green-600"><span>Desconto</span><span>- {formatPrice(order.discount)}</span></div>}
            <div className="flex justify-between text-lg font-semibold border-t border-border pt-3"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>

          <div>
            <h3 className="font-medium mb-3">Histórico de Status</h3>
            <div className="space-y-3">
              {order.statusHistory.map((history, index) => (
                <div key={history.createdAt} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${index === 0 ? "bg-primary" : "bg-border"} flex-shrink-0`} />
                  <div className="flex-1 border-l border-border pl-3">
                    <p className="font-medium">{STATUS_LABELS[history.status] || history.status}</p>
                    <p className="text-sm text-text-muted">{formatDate(history.createdAt)}</p>
                    {history.notes && <p className="text-sm text-text-muted italic">{history.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}