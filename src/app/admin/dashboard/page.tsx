"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { brand } from "@/lib/brand";
import { formatPrice } from "@/lib/utils";
import {
  Package,
  Gift,
  ShoppingBag,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Plus,
  Eye,
  TrendingUp,
} from "lucide-react";

interface Stats {
  products: {
    total: number;
    active: number;
    inactive: number;
    featured: number;
  };
  baskets: {
    total: number;
    active: number;
    featured: number;
  };
  orders: {
    total: number;
    pending: number;
    received: number;
    preparing: number;
    readyForDelivery: number;
    delivered: number;
    cancelled: number;
    revenue: number;
  };
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    fetchStats();
    fetchRecentOrders();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders?limit=5");
      const data = await res.json();
      setRecentOrders(data.orders || []);
    } catch (error) {
      console.error("Error fetching recent orders:", error);
    }
  };

  const statCards = stats ? [
    {
      title: "Produtos Cadastrados",
      value: stats.products.total,
      subtitle: `${stats.products.active} ativos, ${stats.products.inactive} inativos`,
      icon: Package,
      color: "text-primary bg-primary/10",
      href: "/admin/products",
    },
    {
      title: "Cestas Disponíveis",
      value: stats.baskets.active,
      subtitle: `${stats.baskets.total} no total, ${stats.baskets.featured} em destaque`,
      icon: Gift,
      color: "text-caramel bg-caramel/10",
      href: "/admin/baskets",
    },
    {
      title: "Pedidos Recebidos",
      value: stats.orders.total,
      subtitle: `${stats.orders.pending} pendentes`,
      icon: ShoppingBag,
      color: "text-secondary bg-secondary/10",
      href: "/admin/orders",
    },
    {
      title: "Faturamento",
      value: formatPrice(stats.orders.revenue),
      subtitle: "Pedidos entregues",
      icon: TrendingUp,
      color: "text-green-600 bg-green-50",
      href: "/admin/orders",
    },
  ] : [];

  const orderStatusCards = stats ? [
    { label: "Pendentes", value: stats.orders.pending, icon: Clock, color: "text-yellow-600 bg-yellow-50" },
    { label: "Recebidos", value: stats.orders.received, icon: CheckCircle, color: "text-blue-600 bg-blue-50" },
    { label: "Em Preparação", value: stats.orders.preparing, icon: Package, color: "text-purple-600 bg-purple-50" },
    { label: "Pronto p/ Entrega", value: stats.orders.readyForDelivery, icon: Truck, color: "text-green-600 bg-green-50" },
    { label: "Entregues", value: stats.orders.delivered, icon: CheckCircle, color: "text-gray-600 bg-gray-100" },
    { label: "Cancelados", value: stats.orders.cancelled, icon: XCircle, color: "text-red-600 bg-red-50" },
  ] : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl font-medium">Dashboard</h1>
          <p className="text-text-muted mt-1">Bem-vindo ao painel do {brand.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/products/new" className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Novo Produto
          </Link>
          <Link href="/admin/baskets/new" className="btn-secondary">
            <Plus className="w-4 h-4 mr-2" />
            Nova Cesta
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" aria-busy="true">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-cream animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card) => (
            <Link key={card.title} href={card.href} className="block group">
              <Card variant="outlined" padding="lg" className="hover:border-primary/50 hover:shadow-lg transition-all h-full">
                <CardContent className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center`}>
                      <card.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <Eye className="w-5 h-5 text-text-muted group-hover:text-primary transition-colors" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-3xl font-semibold font-serif">{card.value}</p>
                    <p className="font-medium mt-1">{card.title}</p>
                    <p className="text-sm text-text-muted mt-1">{card.subtitle}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <div>
        <h2 className="font-serif text-2xl font-medium mb-4">Status dos Pedidos</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {orderStatusCards.map((card) => (
            <Card key={card.label} variant="outlined" padding="md" className="text-center">
              <CardContent className="space-y-2">
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${card.color}`}>
                  <card.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-2xl font-semibold font-serif">{card.value}</p>
                <p className="text-sm text-text-muted">{card.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card variant="outlined" padding="none">
        <CardHeader className="p-5 border-b border-border flex flex-row items-center justify-between">
          <CardTitle>Pedidos Recentes</CardTitle>
          <Link href="/admin/orders" className="text-sm text-primary hover:text-coffee font-medium">
            Ver todos →
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-text-muted">
              Nenhum pedido ainda. Quando um cliente finalizar via WhatsApp, ele aparecerá aqui.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/admin/orders/${order.id}`}
                  className="flex items-center justify-between p-5 hover:bg-cream/50 transition-colors"
                >
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-sm text-text-muted">{order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatPrice(order.total)}</p>
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PENDING: "Pendente",
    RECEIVED: "Recebido",
    PREPARING: "Em preparação",
    READY_FOR_DELIVERY: "Pronto p/ entrega",
    DELIVERED: "Entregue",
    CANCELLED: "Cancelado",
  };
  return labels[status] || status;
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-800",
    RECEIVED: "bg-blue-100 text-blue-800",
    PREPARING: "bg-purple-100 text-purple-800",
    READY_FOR_DELIVERY: "bg-green-100 text-green-800",
    DELIVERED: "bg-gray-100 text-gray-800",
    CANCELLED: "bg-red-100 text-red-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}