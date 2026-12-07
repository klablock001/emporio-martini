"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { brand } from "@/lib/brand";
import { Save, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Settings {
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

const defaultSettings: Settings = {
  storeName: "Empório Martini",
  storeDescription: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",
  logo: "",
  whatsapp: "5511999999999",
  instagram: "https://instagram.com/empório-martini",
  email: "contato@emporiomartini.com.br",
  address: "Rua das Flores, 123 - Vila Madalena, São Paulo - SP",
  businessHours: "Seg a Sex: 9h às 18h | Sáb: 9h às 14h",
  deliveryInfo: "Entrega em até 2 dias úteis para São Paulo capital. Consulte prazos para outras regiões.",
  deliveryRegions: "São Paulo, Grande São Paulo",
  aboutText: "O Empório Martini nasceu da paixão por gastronomia e da vontade de compartilhar experiências únicas através de produtos selecionados com carinho.",
  heroTitle: "Pequenos detalhes, grandes experiências",
  heroSubtitle: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",
  heroImage: "/images/hero/basket-hero.jpg",
  seoTitle: "Empório Martini — Empório Gourmet & Cestas Especiais",
  seoDescription: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",
  googleAnalyticsId: "",
  metaPixelId: "",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      setSettings({ ...defaultSettings, ...data });
    } catch (error) {
      console.error("Error fetching settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (!res.ok) throw new Error("Erro ao salvar");

      setMessage({ type: "success", text: "Configurações salvas com sucesso!" });
    } catch (error) {
      setMessage({ type: "error", text: "Erro ao salvar configurações. Tente novamente." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6" aria-busy="true">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} variant="outlined" padding="lg" className="animate-pulse">
            <div className="h-8 bg-cream rounded w-1/4 mb-4" />
            <div className="h-4 bg-cream rounded w-1/2" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-serif text-3xl lg:text-4xl font-medium">Configurações</h1>
        <p className="text-text-muted mt-1">Gerencie as configurações gerais da loja</p>
      </div>

      {message && (
        <div className={cn(
          "p-4 rounded-lg flex items-center gap-3",
          message.type === "success" ? "bg-green-50 border border-green-200 text-green-700" : "bg-red-50 border border-red-200 text-red-700"
        )} role="alert">
          {message.type === "success" ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card variant="outlined" padding="lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Identidade da Loja
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input name="storeName" label="Nome da Loja *" value={settings.storeName} onChange={handleChange} required />
            <Input name="storeDescription" label="Descrição/Tagline" value={settings.storeDescription} onChange={handleChange} />
            <Input name="logo" label="URL do Logotipo" value={settings.logo} onChange={handleChange} placeholder="https://..." />
            <Input name="heroTitle" label="Título do Hero (Homepage)" value={settings.heroTitle} onChange={handleChange} />
            <Input name="heroSubtitle" label="Subtítulo do Hero" value={settings.heroSubtitle} onChange={handleChange} />
            <Input name="heroImage" label="Imagem do Hero" value={settings.heroImage} onChange={handleChange} placeholder="/images/hero/basket-hero.jpg" />
          </CardContent>
        </Card>

        <Card variant="outlined" padding="lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Contato e Localização
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input name="whatsapp" label="WhatsApp (com DDD, só números)" value={settings.whatsapp} onChange={handleChange} placeholder="5511999999999" />
            <Input name="email" type="email" label="E-mail" value={settings.email} onChange={handleChange} />
            <Input name="instagram" label="Instagram URL" value={settings.instagram} onChange={handleChange} placeholder="https://instagram.com/seuusuario" />
            <Input name="address" label="Endereço Completo" value={settings.address} onChange={handleChange} />
            <Input name="businessHours" label="Horário de Atendimento" value={settings.businessHours} onChange={handleChange} />
          </CardContent>
        </Card>

        <Card variant="outlined" padding="lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              </svg>
              Entrega
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input name="deliveryInfo" label="Informações de Entrega" value={settings.deliveryInfo} onChange={handleChange} />
            <Input name="deliveryRegions" label="Regiões Atendidas" value={settings.deliveryRegions} onChange={handleChange} placeholder="São Paulo, Grande São Paulo, ABC" />
          </CardContent>
        </Card>

        <Card variant="outlined" padding="lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 01-2 2v3a2 2 0 01-2 2H7a2 2 0 01-2-2v-3a2 2 0 01-2-2H2a1 1 0 01-1-1V8a1 1 0 011-1h3a1 1 0 001-1V4a2 2 0 014 0z" />
              </svg>
              Sobre a Loja
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1.5">Texto Institucional (Nossa História)</label>
              <textarea
                name="aboutText"
                value={settings.aboutText}
                onChange={handleChange}
                rows={6}
                className="input-base"
                placeholder="Conte a história da sua loja..."
              />
            </div>
          </CardContent>
        </Card>

        <Card variant="outlined" padding="lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              SEO e Analytics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input name="seoTitle" label="Título SEO" value={settings.seoTitle} onChange={handleChange} />
            <Input name="seoDescription" label="Descrição SEO" value={settings.seoDescription} onChange={handleChange} />
            <Input name="googleAnalyticsId" label="Google Analytics ID (GA-XXXXXXXXX)" value={settings.googleAnalyticsId} onChange={handleChange} placeholder="G-XXXXXXXXXX" />
            <Input name="metaPixelId" label="Meta Pixel ID" value={settings.metaPixelId} onChange={handleChange} placeholder="1234567890" />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button type="button" variant="outline" onClick={fetchSettings}>
            Recarregar
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Salvar Configurações
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}