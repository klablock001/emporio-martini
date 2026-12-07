"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, MapPin, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function CartDrawer() {
  const { items, removeItem, updateQuantity, getSubtotal, isOpen, setIsOpen, clearCart } = useCart();
  const subtotal = getSubtotal();
  const shipping = subtotal > 300 ? 0 : 25;
  const total = subtotal + shipping;

  if (!isOpen) return null;

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    let message = `Olá! Gostaria de fazer um pedido no ${brand.name}:\n\n`;

    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - Qtd: ${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
    });

    message += `\nSubtotal: ${formatPrice(subtotal)}`;
    if (shipping > 0) {
      message += `\nEntrega: ${formatPrice(shipping)}`;
    }
    message += `\nTotal: ${formatPrice(total)}`;
    message += `\n\nGostaria de finalizar via WhatsApp.`;

    window.open(getWhatsAppUrl(message), "_blank");
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={cn(
          "fixed right-0 top-0 h-full z-50 bg-white shadow-xl flex flex-col transition-transform duration-300 ease-in-out",
          "lg:static lg:shadow-none lg:bg-transparent lg:w-auto lg:h-auto lg:flex-row lg:items-center lg:px-0",
          isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
        role="dialog"
        aria-label="Sacola de compras"
        aria-modal="true"
      >
        <div className="flex flex-col flex-1 lg:flex-row lg:w-[480px]">
          <div className="flex items-center justify-between p-4 border-b border-border lg:hidden">
            <h2 className="font-serif text-xl font-medium">Sacola de Compras</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-text-muted hover:text-text transition-colors rounded-md hover:bg-cream"
              aria-label="Fechar sacola"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 lg:p-0 lg:border-l lg:border-border lg:w-[480px]">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center py-12">
                <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8 text-text-muted" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-2">Sua sacola está vazia</h3>
                <p className="text-text-muted mb-6 max-w-xs">
                  Adicione produtos incríveis para começar seu pedido.
                </p>
                <Button onClick={() => setIsOpen(false)} variant="primary">
                  Continuar comprando
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 bg-cream/50 rounded-xl hover:bg-cream/80 transition-colors"
                  >
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-text-muted">
                          <ShoppingBag className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{item.name}</h4>
                      <p className="text-text-muted text-sm">{formatPrice(item.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 rounded-lg bg-white border border-border text-text-muted hover:text-text hover:border-primary transition-colors"
                          aria-label={`Diminuir quantidade de ${item.name}`}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 rounded-lg bg-white border border-border text-text-muted hover:text-text hover:border-primary transition-colors"
                          aria-label={`Aumentar quantidade de ${item.name}`}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto p-1.5 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                          aria-label={`Remover ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Entrega</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-primary">Grátis</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  {shipping > 0 && subtotal > 0 && (
                    <p className="text-xs text-primary text-center">
                      Frete grátis em pedidos acima de R$ 300
                    </p>
                  )}
                  <div className="flex justify-between text-lg font-semibold border-t border-border pt-3">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="p-4 border-t border-border bg-white/95 backdrop-blur-sm lg:border-t-0 lg:border-l lg:border-border lg:p-6 lg:w-[480px]">
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3 p-3 bg-cream rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Entrega para São Paulo</p>
                    <p className="text-xs text-text-muted">{brand.deliveryInfo}</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleWhatsAppCheckout}
                className="w-full py-4 text-lg"
                size="lg"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Finalizar via WhatsApp
              </Button>

              <Button
                onClick={() => setIsOpen(false)}
                variant="ghost"
                className="w-full mt-3"
              >
                Continuar comprando
              </Button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}