import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/brand";
import { ArrowRightIcon, HeartIcon, TruckIcon, ShieldIcon, AwardIcon, LeafIcon, Camera } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    name: "Cestas Especiais",
    description: "Experiências gastronômicas montadas artesanalmente para presentear e compartilhar momentos especiais.",
    image: "/images/categories/categoria-cestas.png",
    href: "/cestas",
  },
  {
    name: "Vinhos Selecionados",
    description: "Tintos, brancos, rosés e espumantes de pequenas vinícolas e produtores renomados.",
    image: "/images/categories/categoria-vinhos.png",
    href: "/vinhos",
  },
  {
    name: "Massas Artesanais",
    description: "Fettuccine, pappardelle, tagliatelle e massas especiais de produção artesanal italiana.",
    image: "/images/categories/categoria-massas.png",
    href: "/massas",
  },
  {
    name: "Geleias e Conservas",
    description: "Geleias de frutas vermelhas, damasco, figo, chutneys, antepastos e conservas especiais.",
    image: "/images/categories/categoria-geleias.png",
    href: "/geleias",
  },
  {
    name: "Azeites e Condimentos",
    description: "Azeites extravirgens, aceto balsâmico, mostardas especiais, molhos e temperos selecionados.",
    image: "/images/categories/categoria-azeites.png",
    href: "/azeites",
  },
  {
    name: "Petiscos e Acompanhamentos",
    description: "Grissinis, crackers, castanhas, frutas secas, chocolates e biscoitos finos.",
    image: "/images/categories/categoria-petiscos.png",
    href: "/petiscos",
  },
];

const features = [
  { icon: TruckIcon, title: "Entrega Cuidadosa", description: "Produtos embalados com carinho e entregues com segurança na sua porta." },
  { icon: ShieldIcon, title: "Qualidade Garantida", description: "Seleção criteriosa de produtores artesanais e marcas premium." },
  { icon: HeartIcon, title: "Feito para Presentear", description: "Embalagens elegantes e opções de mensagem personalizada." },
  { icon: AwardIcon, title: "Curadoria Especializada", description: "Cada produto é escolhido por quem entende de gastronomia." },
];

const testimonials = [
  { name: "Maria S.", location: "São Paulo - SP", text: "A cesta para dois foi perfeita para nosso aniversário. Produtos de altíssima qualidade e a apresentação impecável.", rating: 5 },
  { name: "Carlos M.", location: "Campinas - SP", text: "Compro vinhos aqui há meses. A seleção é excelente e o atendimento via WhatsApp é muito ágil.", rating: 5 },
  { name: "Ana P.", location: "Santos - SP", text: "As geleias artesanais são as melhores que já provei. Sabores autênticos, sem excesso de açúcar.", rating: 5 },
];

const sampleProducts = [
  { id: "1", name: "Cesta Individual Clássica", slug: "cesta-individual-classica", price: 189.90, image: "/images/baskets/individual-1.jpg", shortDescription: "Geleia, antepasto, crackers, castanhas, chocolate, biscoitos e bebida.", type: "INDIVIDUAL", description: "", compareAtPrice: null, images: [{ url: "/images/baskets/individual-1.jpg" }] },
  { id: "2", name: "Cesta a Dois Romântica", slug: "cesta-dois-romantica", price: 349.90, image: "/images/baskets/duo-1.jpg", shortDescription: "Vinho, massa, molho, antepasto, geleia, grissinis, chocolate e acompanhamentos.", type: "DUO", description: "", compareAtPrice: null, images: [{ url: "/images/baskets/duo-1.jpg" }] },
  { id: "3", name: "Cesta Café da Manhã", slug: "cesta-cafe-manha", price: 159.90, image: "/images/baskets/individual-2.jpg", shortDescription: "Pães artesanais, manteiga, geleia, mel, frutas, café especial e suco.", type: "INDIVIDUAL", description: "", compareAtPrice: null, images: [{ url: "/images/baskets/individual-2.jpg" }] },
  { id: "4", name: "Cesta Queijos e Vinhos", slug: "cesta-queijos-vinhos", price: 429.90, image: "/images/baskets/duo-2.jpg", shortDescription: "Vinho tinto, queijos selecionados, geleia de figo, nozes, torradas e chocolates.", type: "DUO", description: "", compareAtPrice: null, images: [{ url: "/images/baskets/duo-2.jpg" }] },
];

const sampleEmporioProducts = [
  { id: "1", name: "Vinho Tinto Reserva", slug: "vinho-tinto-reserva", price: 89.90, image: "/images/products/vinho-1.jpg", category: { id: "1", name: "Vinhos", slug: "vinhos" }, shortDescription: "Blend de uvas tintas, 18 meses em carvalho.", description: "", compareAtPrice: null, images: [{ url: "/images/products/vinho-1.jpg" }] },
  { id: "2", name: "Massa Pappardelle Artesanal", slug: "massa-pappardelle", price: 34.90, image: "/images/products/massa-1.jpg", category: { id: "2", name: "Massas", slug: "massas" }, shortDescription: "Massa longa de ovos, secagem lenta.", description: "", compareAtPrice: null, images: [{ url: "/images/products/massa-1.jpg" }] },
  { id: "3", name: "Geleia de Frutas Vermelhas", slug: "geleia-frutas-vermelhas", price: 28.90, image: "/images/products/geleia-1.jpg", category: { id: "3", name: "Geleias", slug: "geleias" }, shortDescription: "Morangos, framboesas e amoras, sem conservantes.", description: "", compareAtPrice: null, images: [{ url: "/images/products/geleia-1.jpg" }] },
  { id: "4", name: "Azeite Extravirgem Arbequina", slug: "azeite-arbequina", price: 65.90, image: "/images/products/azeite-1.jpg", category: { id: "4", name: "Azeites", slug: "azeites" }, shortDescription: "Monovarietal, colheita precoce, notas frutadas.", description: "", compareAtPrice: null, images: [{ url: "/images/products/azeite-1.jpg" }] },
];

export default function Home() {
  return (
    <>
      <Hero backgroundImage="/images/hero/hero.png" mobileBackgroundImage="/images/hero/mobile.png" />

      <section className="section-py bg-white" aria-labelledby="features-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 id="features-title" className="font-heading text-3xl sm:text-4xl font-semibold mb-4" style={{ fontFamily: brand.typography.heading }}>
              Por que escolher o {brand.name}?
            </h2>
            <p className="text-[${brand.colors.textMuted]} text-lg">
              Compromisso com a qualidade, o sabor e a experiência de cada cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <Card key={feature.title} variant="outlined" padding="lg" className="text-center group hover:border-[${brand.colors.primary}]/50 transition-colors">
                <CardContent className="space-y-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[${brand.colors.cream}] text-[${brand.colors.primary}] group-hover:bg-[${brand.colors.primary}] group-hover:text-white transition-all duration-300">
                    <feature.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                    {feature.title}
                  </h3>
                  <p className="text-[${brand.colors.textMuted]}">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-py" aria-labelledby="categories-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 id="categories-title" className="font-heading text-3xl sm:text-4xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                Descubra Nosso Empório
              </h2>
              <p className="text-[${brand.colors.textMuted]} mt-1">Categorias selecionadas com carinho</p>
            </div>
            <Link
              href="/empório"
              className="inline-flex items-center gap-2 text-[${brand.colors.primary}] font-medium hover:text-[${brand.colors.coffee}] transition-colors"
            >
              Ver todas as categorias
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <CategoryGrid categories={categories} />
        </div>
      </section>

      <section className="section-py bg-white" aria-labelledby="baskets-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 id="baskets-title" className="font-heading text-3xl sm:text-4xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                Cestas Gourmet — Nosso Carro-Chefe
              </h2>
              <p className="text-[${brand.colors.textMuted]} mt-1">
                Montadas artesanalmente com produtos selecionados para cada ocasião.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card variant="elevated" padding="lg" className="relative overflow-hidden group flex flex-col">
              <CardContent className="relative space-y-4 h-full flex flex-col">
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-[${brand.colors.cream}] text-[${brand.colors.primary}] text-sm font-medium rounded-full">
                  <LeafIcon className="w-3 h-3" />
                  Individual
                </div>
                <h3 className="font-heading text-2xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                  Cesta Individual
                </h3>
                <p className="text-[${brand.colors.textMuted]} flex-1">
                  Uma experiência gastronômica para uma pessoa: geleia artesanal, antepasto, crackers especiais, castanhas, chocolate, biscoitos finos e bebida especial.
                </p>
                <Link href="/cestas/individual" className="inline-flex items-center gap-2 text-[${brand.colors.primary}] font-medium hover:text-[${brand.colors.coffee}] transition-colors mt-auto">
                  Ver opções
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </CardContent>
            </Card>

            <Card variant="elevated" padding="lg" className="relative overflow-hidden group flex flex-col">
              <CardContent className="relative space-y-4 h-full flex flex-col">
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-[${brand.colors.cream}] text-[${brand.colors.secondary}] text-sm font-medium rounded-full">
                  <HeartIcon className="w-3 h-3" />
                  Para Compartilhar
                </div>
                <h3 className="font-heading text-2xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                  Cesta a Dois
                </h3>
                <p className="text-[${brand.colors.textMuted]} flex-1">
                  Experiência completa para compartilhar: vinho ou espumante, massa especial, molho gourmet, antepasto, geleia, grissinis, chocolate e produtos complementares.
                </p>
                <Link href="/cestas/duo" className="inline-flex items-center gap-2 text-[${brand.colors.secondary}] font-medium hover:text-[${brand.colors.bordeaux}] transition-colors mt-auto">
                  Ver opções
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg" className="border-2 border-dashed border-[${brand.colors.border}] h-full flex flex-col">
              <CardContent className="relative space-y-4 h-full flex flex-col text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-dashed border-[${brand.colors.primary}] text-[${brand.colors.primary}] mb-4">
                  <span className="font-heading text-2xl font-bold" style={{ fontFamily: brand.typography.heading }}>
                    EM
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                  Monte Sua Cesta
                </h3>
                <p className="text-[${brand.colors.textMuted]} flex-1">
                  Escolha os produtos que deseja e nós montamos uma cesta personalizada para você ou para presentear alguém especial.
                </p>
                <Link href="/cestas/monte-sua" className="mt-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium rounded-xl bg-primary text-white hover:bg-coffee transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                  Começar agora
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </CardContent>
            </Card>
          </div>

          <ProductGrid products={sampleProducts as any} />

          <div className="mt-12 bg-[${brand.colors.primary}]/5 border border-[${brand.colors.primary}]/20 rounded-[${brand.borderRadius.xl}] p-6 md:p-8 text-center">
            <p className="text-[${brand.colors.textMuted}] mb-4 max-w-2xl mx-auto">
              "Cada cesta é preparada especialmente por nós, com uma seleção cuidadosa de produtos. Nossa composição pode variar conforme a disponibilidade, sempre preservando a qualidade e a experiência proposta."
            </p>
            <Link href="/cestas" className="inline-flex items-center gap-2 text-[${brand.colors.primary}] font-medium hover:text-[${brand.colors.coffee}] transition-colors">
              Ver todas as cestas
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-py" aria-labelledby="empório-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 id="empório-title" className="font-heading text-3xl sm:text-4xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                Destaques do Empório
              </h2>
              <p className="text-[${brand.colors.textMuted]} mt-1">Produtos selecionados para sua despensa gourmet</p>
            </div>
            <Link
              href="/empório"
              className="inline-flex items-center gap-2 text-[${brand.colors.primary}] font-medium hover:text-[${brand.colors.coffee}] transition-colors"
            >
              Ver todos os produtos
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <ProductGrid products={sampleEmporioProducts as any} />
        </div>
      </section>

      <section className="section-py" aria-labelledby="testimonials-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 id="testimonials-title" className="font-heading text-3xl sm:text-4xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
              O que dizem nossos clientes
            </h2>
            <p className="text-[${brand.colors.textMuted]} text-lg mt-1">
              Experiências reais de quem já provou e aprovou.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} variant="outlined" padding="lg" className="h-full">
                <CardContent className="space-y-4 h-full flex flex-col">
                  <div className="flex items-center gap-1" aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}>
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < testimonial.rating ? "text-[${brand.colors.accent}] fill-current" : "text-[${brand.colors.border]}"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[${brand.colors.textMuted]} flex-1 italic">"{testimonial.text}"</p>
                  <div className="pt-4 border-t border-[${brand.colors.border}]">
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-[${brand.colors.textMuted]}">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-py bg-white" aria-labelledby="newsletter-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-[${brand.colors.primary}] to-[${brand.colors.secondary}] text-white">
            <CardContent className="text-center max-w-2xl mx-auto space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm">
                <LeafIcon className="w-8 h-8" />
              </div>
              <div>
                <h2 id="newsletter-title" className="font-heading text-3xl sm:text-4xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                  Receba nossas novidades
                </h2>
                <p className="text-[${brand.colors.cream}] mt-2 text-lg">
                  Cadastre-se e receba receitas exclusivas, lançamentos e ofertas especiais.
                </p>
              </div>
              <form action="/newsletter" method="POST" className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  name="email"
                  placeholder="Seu melhor e-mail"
                  required
                  className="flex-1 px-5 py-3 rounded-[${brand.borderRadius.lg}] bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-[${brand.colors.cream}] focus:outline-none focus:ring-2 focus:ring-[${brand.colors.accent}] focus:border-transparent transition-all"
                  aria-label="E-mail para newsletter"
                />
                <Button type="submit" variant="accent" size="lg" className="whitespace-nowrap px-8">
                  Inscrever-se
                  <ArrowRightIcon className="ml-2 w-5 h-5" />
                </Button>
              </form>
              <p className="text-[${brand.colors.cream}]/60 text-sm">Respeitamos sua privacidade. Sem spam, apenas coisas boas.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-py bg-[${brand.colors.coffee}] text-[${brand.colors.cream}]" aria-labelledby="instagram-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 id="instagram-title" className="font-heading text-3xl sm:text-4xl font-semibold" style={{ fontFamily: brand.typography.heading }}>
                {brand.name} no Instagram
              </h2>
              <p className="text-[${brand.colors.accent}] mt-1">Acompanhe nosso dia a dia e inspirações gastronômicas</p>
            </div>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[${brand.colors.accent}] font-medium hover:text-white transition-colors"
            >
              Ver perfil
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3" role="list" aria-label="Feed do Instagram">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <a
                key={num}
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-square overflow-hidden rounded-[${brand.borderRadius.lg}] group focus:outline-none focus:ring-2 focus:ring-[${brand.colors.accent}] focus:ring-offset-2 focus:ring-offset-[${brand.colors.coffee}]"
                aria-label={`Post ${num} do Instagram`}
              >
                <div className="w-full h-full bg-[${brand.colors.cream}] flex items-center justify-center" style={{ backgroundImage: `url(/images/instagram/post-${num}.jpg)`, backgroundSize: "cover", backgroundPosition: "center" }}>
                  <div className="absolute inset-0 bg-[${brand.colors.coffee}]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}