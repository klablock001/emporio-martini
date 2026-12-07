export interface Product {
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
  categoryId?: string;
  category?: Category | { id: string; name: string; slug: string } | null;
  brandId?: string | null;
  brand?: Brand | { id: string; name: string; slug: string } | null;
  images: ProductImage[] | { url: string; alt?: string | null; id?: string }[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  position: number;
  productId: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  parent?: Category | null;
  children?: Category[];
  featured: boolean;
  order: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  website: string | null;
}

export interface Basket {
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
  items?: BasketItem[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface BasketItem {
  id: string;
  quantity: number;
  notes: string | null;
  basketId?: string;
  productId?: string;
  product?: Product | { id: string; name: string; images: { url: string }[] };
}

export interface CartItem {
  id: string;
  type: "product" | "basket";
  product?: Product;
  basket?: Basket;
  quantity: number;
  price: number;
  name: string;
  image: string | null;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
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
  paymentStatus: PaymentStatus;
  whatsappSent: boolean;
  items: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus =
  | "PENDING"
  | "RECEIVED"
  | "PREPARING"
  | "READY_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  name: string;
  productId: string | null;
  basketId: string | null;
}

export interface SiteSettings {
  storeName: string;
  storeDescription: string;
  logo: string;
  whatsapp: string;
  instagram: string;
  email: string;
  address: string;
  businessHours: string;
  deliveryInfo: string;
  deliveryRegions: string;
  aboutText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  seoTitle: string;
  seoDescription: string;
  googleAnalyticsId: string;
  metaPixelId: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "Pendente",
  RECEIVED: "Recebido",
  PREPARING: "Em preparação",
  READY_FOR_DELIVERY: "Pronto para entrega",
  DELIVERED: "Entregue",
  CANCELLED: "Cancelado",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  RECEIVED: "bg-blue-100 text-blue-800",
  PREPARING: "bg-purple-100 text-purple-800",
  READY_FOR_DELIVERY: "bg-green-100 text-green-800",
  DELIVERED: "bg-gray-100 text-gray-800",
  CANCELLED: "bg-red-100 text-red-800",
};