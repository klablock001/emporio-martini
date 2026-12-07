"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { formatPrice, getWhatsAppUrl } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { brand } from "@/lib/brand";
import { Plus, Minus, Trash2, ArrowLeft, Truck, MapPin, Shield, Heart, MessageSquare, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCart();
  const subtotal = getSubtotal();
  const shipping = subtotal > 300 ? 0 : 25;
  const total = subtotal + shipping;
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpf: "",
    address: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    zip: "",
    notes: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderCreated, setOrderCreated] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    if (items.length > 0 && !showCheckout) {
      setShowCheckout(true);
    }
  }, [items.length, showCheckout]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Nome é obrigatório";
    if (!formData.email.trim()) errors.email = "E-mail é obrigatório";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "E-mail inválido";
    if (!formData.phone.trim()) errors.phone = "Telefone é obrigatório";
    if (!formData.address.trim()) errors.address = "Endereço é obrigatório";
    if (!formData.number.trim()) errors.number = "Número é obrigatório";
    if (!formData.neighborhood.trim()) errors.neighborhood = "Bairro é obrigatório";
    if (!formData.city.trim()) errors.city = "Cidade é obrigatória";
    if (!formData.state.trim()) errors.state = "Estado é obrigatório";
    if (!formData.zip.trim()) errors.zip = "CEP é obrigatório";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const orderItems = items.map((item) => ({
        type: item.type,
        productId: item.type === "product" ? item.product?.id : undefined,
        basketId: item.type === "basket" ? item.basket?.id : undefined,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      const shippingAddress = `${formData.address}, ${formData.number}${formData.complement ? `, ${formData.complement}` : ""} - ${formData.neighborhood}, ${formData.city} - ${formData.state}, ${formData.zip}`;

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          customerCpf: formData.cpf || undefined,
          shippingAddress,
          shippingCity: formData.city,
          shippingState: formData.state,
          shippingZip: formData.zip,
          shippingNotes: formData.notes,
          items: orderItems,
        }),
      });

      if (!res.ok) throw new Error("Erro ao criar pedido");

      const order = await res.json();
      setOrderNumber(order.orderNumber);
      setOrderCreated(true);

      // Generate WhatsApp message
      let message = `Olá! Gostaria de confirmar meu pedido *${order.orderNumber}* no ${brand.name}:\n\n`;
      items.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - Qtd: ${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
      });
      message += `\nSubtotal: ${formatPrice(subtotal)}`;
      if (shipping > 0) message += `\nEntrega: ${formatPrice(shipping)}`;
      message += `\nTotal: ${formatPrice(total)}`;
      message += `\n\nDados de entrega:\n${formData.name}\n${shippingAddress}`;
      if (formData.notes) message += `\n\nObs: ${formData.notes}`;
      message += `\n\nGostaria de finalizar o pagamento e confirmar a entrega.`;

      // Open WhatsApp after a short delay
      setTimeout(() => {
        window.open(getWhatsAppUrl(message), "_blank");
      }, 1000);
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Erro ao criar pedido. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppOnly = () => {
    if (items.length === 0) return;
    let message = `Olá! Gostaria de fazer um pedido no ${brand.name}:\n\n`;
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - Qtd: ${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
    });
    message += `\nSubtotal: ${formatPrice(subtotal)}`;
    if (shipping > 0) message += `\nEntrega: ${formatPrice(shipping)}`;
    message += `\nTotal: ${formatPrice(total)}`;
    message += `\n\nGostaria de finalizar via WhatsApp.`;
    window.open(getWhatsAppUrl(message), "_blank");
  };

  if (orderCreated) {
    return (
      <div className="min-h-screen py-16 lg:py-24">
        <div className="container-brand">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium mb-4">Pedido criado com sucesso!</h1>
            <p className="text-text-muted mb-2">Seu número do pedido:</p>
            <p className="font-serif text-3xl font-medium text-primary mb-8">{orderNumber}</p>
            <p className="text-text-muted mb-8">
              Abrimos o WhatsApp para você finalizar o pagamento e combinar a entrega.
              Se não abriu automaticamente, clique no botão abaixo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsAppOnly} size="lg" className="w-full sm:w-auto">
                <MessageSquare className="w-5 h-5 mr-2" />
                Abrir WhatsApp
              </Button>
              <Link href="/">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Voltar à loja
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 lg:py-16">
      <div className="container-brand">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Continuar comprando
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {items.length === 0 ? (
              <Card variant="outlined" padding="lg" className="text-center py-16">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto">
                    <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <h2 className="font-serif text-2xl font-medium">Sua sacola está vazia</h2>
                  <p className="text-text-muted max-w-xs mx-auto">
                    Adicione produtos incríveis para começar seu pedido gourmet.
                  </p>
                  <Link href="/empório">
                    <Button variant="primary">Explorar o Empório</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card variant="outlined" padding="none" className="overflow-hidden">
                  <CardHeader className="p-5 border-b border-border">
                    <CardTitle className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      Sacola de Compras ({items.length} item{items.length !== 1 ? "s" : ""})
                    </CardTitle>
                  </CardHeader>
                  <div className="divide-y divide-border">
                    {items.map((item) => (
                      <div key={item.id} className="p-5 flex gap-4">
                        <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                          {item.image ? (
                            <Image src={item.image} alt="" fill className="object-cover" sizes="80px" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-text-muted">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-text-muted mt-1">{formatPrice(item.price)}</p>
                          <div className="flex items-center gap-2 mt-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 rounded-lg bg-cream text-text-muted hover:text-text hover:bg-primary/10 transition-colors"
                              aria-label={`Diminuir quantidade de ${item.name}`}
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-10 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 rounded-lg bg-cream text-text-muted hover:text-text hover:bg-primary/10 transition-colors"
                              aria-label={`Aumentar quantidade de ${item.name}`}
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="ml-auto p-2 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                              aria-label={`Remover ${item.name}`}
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card variant="outlined" padding="lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      Finalizar via WhatsApp
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-text-muted">
                      Enviaremos seu pedido para nosso WhatsApp onde você poderá combinar pagamento e entrega.
                    </p>
                    <Button
                      onClick={handleWhatsAppOnly}
                      className="w-full py-4 text-lg"
                      size="lg"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Enviar pedido para WhatsApp
                    </Button>
                  </CardContent>
                </Card>
              </>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card variant="elevated" padding="lg" className="sticky top-24 space-y-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Resumo do Pedido
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Subtotal ({items.length} item{items.length !== 1 ? "s" : ""})</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Entrega</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-primary flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" /> Grátis
                        </span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  {shipping > 0 && subtotal > 0 && (
                    <p className="text-xs text-primary text-center bg-primary/5 px-3 py-2 rounded-lg">
                      Frete grátis em pedidos acima de R$ 300
                    </p>
                  )}
                  <div className="flex justify-between text-lg font-semibold border-t border-border pt-3">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <h4 className="font-medium flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" />
                    Entrega
                  </h4>
                  <p className="text-sm text-text-muted">{brand.deliveryInfo}</p>
                  <div className="flex items-center gap-2 p-3 bg-cream rounded-lg">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm text-text-muted">Regiões: {brand.deliveryRegions}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <h4 className="font-medium flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Segurança
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm text-text-muted">
                    <div className="flex items-center gap-2 p-2 bg-cream rounded-lg">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Pagamento na entrega</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-cream rounded-lg">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Dados protegidos</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-cream rounded-lg">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Entrega rastreada</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-cream rounded-lg">
                      <Heart className="w-4 h-4 text-primary" />
                      <span>Satisfação garantida</span>
                    </div>
                  </div>
                </div>

                {items.length > 0 && (
                  <Button
                    onClick={() => setShowCheckout(true)}
                    className="w-full py-4 text-lg"
                    size="lg"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Finalizar Pedido
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {showCheckout && items.length > 0 && !orderCreated && (
        <CheckoutModal
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
          formData={formData}
          formErrors={formErrors}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          submitting={submitting}
          items={items}
          subtotal={subtotal}
          shipping={shipping}
          total={total}
        />
      )}
    </div>
  );
}

function CheckoutModal({
  isOpen,
  onClose,
  formData,
  formErrors,
  onInputChange,
  onSubmit,
  submitting,
  items,
  subtotal,
  shipping,
  total,
}: any) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-border flex items-center justify-between sticky top-0 bg-white z-10">
          <h2 id="checkout-title" className="font-serif text-xl font-medium">Finalizar Pedido</h2>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-text transition-colors rounded-lg hover:bg-cream" aria-label="Fechar">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4">
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-text-muted uppercase tracking-wider">Identificação</h3>
            <Input
              name="name"
              label="Nome completo *"
              value={formData.name}
              onChange={onInputChange}
              error={formErrors.name}
              required
              autoComplete="name"
            />
            <Input
              name="email"
              type="email"
              label="E-mail *"
              value={formData.email}
              onChange={onInputChange}
              error={formErrors.email}
              required
              autoComplete="email"
            />
            <Input
              name="phone"
              label="WhatsApp *"
              value={formData.phone}
              onChange={onInputChange}
              error={formErrors.phone}
              required
              placeholder="(11) 99999-9999"
              autoComplete="tel"
            />
            <Input
              name="cpf"
              label="CPF (opcional)"
              value={formData.cpf}
              onChange={onInputChange}
              placeholder="000.000.000-00"
              autoComplete="off"
            />
          </div>

          <div className="border-t border-border pt-4 space-y-4">
            <h3 className="font-medium text-sm text-text-muted uppercase tracking-wider">Endereço de Entrega</h3>
            <Input
              name="zip"
              label="CEP *"
              value={formData.zip}
              onChange={onInputChange}
              error={formErrors.zip}
              required
              placeholder="00000-000"
              autoComplete="postal-code"
            />
            <Input
              name="address"
              label="Rua/Avenida *"
              value={formData.address}
              onChange={onInputChange}
              error={formErrors.address}
              required
              autoComplete="street-address"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                name="number"
                label="Número *"
                value={formData.number}
                onChange={onInputChange}
                error={formErrors.number}
                required
              />
              <Input
                name="complement"
                label="Complemento"
                value={formData.complement}
                onChange={onInputChange}
                placeholder="Apto, Bloco, Casa"
              />
            </div>
            <Input
              name="neighborhood"
              label="Bairro *"
              value={formData.neighborhood}
              onChange={onInputChange}
              error={formErrors.neighborhood}
              required
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                name="city"
                label="Cidade *"
                value={formData.city}
                onChange={onInputChange}
                error={formErrors.city}
                required
              />
              <Input
                name="state"
                label="Estado *"
                value={formData.state}
                onChange={onInputChange}
                error={formErrors.state}
                required
                placeholder="SP"
                maxLength={2}
              />
            </div>
          </div>

          <div className="border-t border-border pt-4 space-y-4">
            <h3 className="font-medium text-sm text-text-muted uppercase tracking-wider">Observações</h3>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={onInputChange}
              rows={3}
              className="input-base"
              placeholder="Instruções de entrega, horário preferido, mensagem para presente..."
              autoComplete="off"
            />
          </div>

          <div className="border-t border-border pt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Entrega</span>
              <span className="font-medium">{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold border-t border-border pt-3">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <Button type="submit" className="w-full py-4" size="lg" disabled={submitting}>
              {submitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Criando pedido...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Confirmar e ir para WhatsApp
                </>
              )}
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="w-full text-center text-text-muted hover:text-text transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}