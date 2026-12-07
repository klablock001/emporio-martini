import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@emporiomartini.com.br" },
    update: {},
    create: {
      email: "admin@emporiomartini.com.br",
      password: hashedPassword,
      name: "Administrador",
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user criado:", admin.email);

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "vinhos" },
      update: {},
      create: {
        name: "Vinhos",
        slug: "vinhos",
        description: "Seleção especial de vinhos tintos, brancos, rosés e espumantes.",
        image: "/images/categories/categoria-vinhos.png",
        featured: true,
        order: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: "massas" },
      update: {},
      create: {
        name: "Massas",
        slug: "massas",
        description: "Massas artesanais, frescas e secas, além de risotos especiais.",
        image: "/images/categories/categoria-massas.png",
        featured: true,
        order: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: "geleias" },
      update: {},
      create: {
        name: "Geleias e Conservas",
        slug: "geleias",
        description: "Geleias artesanais, chutneys, antepastos e conservas especiais.",
        image: "/images/categories/categoria-geleias.png",
        featured: true,
        order: 3,
      },
    }),
    prisma.category.upsert({
      where: { slug: "azeites" },
      update: {},
      create: {
        name: "Azeites e Condimentos",
        slug: "azeites",
        description: "Azeites extravirgens, aceto balsâmico, mostardas e molhos artesanais.",
        image: "/images/categories/categoria-azeites.png",
        featured: true,
        order: 4,
      },
    }),
    prisma.category.upsert({
      where: { slug: "petiscos" },
      update: {},
      create: {
        name: "Petiscos e Acompanhamentos",
        slug: "petiscos",
        description: "Grissinis, crackers, castanhas, frutas secas, chocolates e biscoitos finos.",
        image: "/images/categories/categoria-petiscos.png",
        featured: true,
        order: 5,
      },
    }),
    prisma.category.upsert({
      where: { slug: "cestas" },
      update: {},
      create: {
        name: "Cestas Especiais",
        slug: "cestas",
        description: "Cestas gourmet montadas artesanalmente para presente.",
        image: "/images/categories/categoria-cestas.png",
        featured: true,
        order: 0,
      },
    }),
  ]);
  console.log("✅ Categorias criadas:", categories.length);

  // Create subcategories for vinhos
  const vinhosCategory = categories.find(c => c.slug === "vinhos");
  if (vinhosCategory) {
    await Promise.all([
      prisma.category.upsert({
        where: { slug: "vinhos-tintos" },
        update: {},
        create: {
          name: "Vinhos Tintos",
          slug: "vinhos-tintos",
          description: "Vinhos tintos encorpados, médios e leves.",
          parentId: vinhosCategory.id,
          order: 1,
        },
      }),
      prisma.category.upsert({
        where: { slug: "vinhos-brancos" },
        update: {},
        create: {
          name: "Vinhos Brancos",
          slug: "vinhos-brancos",
          description: "Vinhos brancos secos, demi-sec e doces.",
          parentId: vinhosCategory.id,
          order: 2,
        },
      }),
      prisma.category.upsert({
        where: { slug: "vinhos-roses" },
        update: {},
        create: {
          name: "Vinhos Rosés",
          slug: "vinhos-roses",
          description: "Vinhos rosés frescos e elegantes.",
          parentId: vinhosCategory.id,
          order: 3,
        },
      }),
      prisma.category.upsert({
        where: { slug: "espumantes" },
        update: {},
        create: {
          name: "Espumantes",
          slug: "espumantes",
          description: "Espumantes brut, demi-sec e moscatel.",
          parentId: vinhosCategory.id,
          order: 4,
        },
      }),
    ]);
  }

  // Create subcategories for massas
  const massasCategory = categories.find(c => c.slug === "massas");
  if (massasCategory) {
    await Promise.all([
      prisma.category.upsert({
        where: { slug: "massas-frescas" },
        update: {},
        create: {
          name: "Massas Frescas",
          slug: "massas-frescas",
          description: "Massas frescas artesanais.",
          parentId: massasCategory.id,
          order: 1,
        },
      }),
      prisma.category.upsert({
        where: { slug: "massas-secas" },
        update: {},
        create: {
          name: "Massas Secas",
          slug: "massas-secas",
          description: "Massas secas artesanais italianas.",
          parentId: massasCategory.id,
          order: 2,
        },
      }),
      prisma.category.upsert({
        where: { slug: "risotos" },
        update: {},
        create: {
          name: "Risotos",
          slug: "risotos",
          description: "Arroz para risoto e kits prontos.",
          parentId: massasCategory.id,
          order: 3,
        },
      }),
    ]);
  }

  // Create subcategories for geleias
  const geleiasCategory = categories.find(c => c.slug === "geleias");
  if (geleiasCategory) {
    await Promise.all([
      prisma.category.upsert({
        where: { slug: "geleias-frutas-vermelhas" },
        update: {},
        create: {
          name: "Geleias de Frutas Vermelhas",
          slug: "geleias-frutas-vermelhas",
          description: "Geleias de morango, framboesa, amora e mix de frutas vermelhas.",
          parentId: geleiasCategory.id,
          order: 1,
        },
      }),
      prisma.category.upsert({
        where: { slug: "geleias-damasco" },
        update: {},
        create: {
          name: "Geleia de Damasco",
          slug: "geleias-damasco",
          description: "Geleia artesanal de damasco.",
          parentId: geleiasCategory.id,
          order: 2,
        },
      }),
      prisma.category.upsert({
        where: { slug: "geleias-figo" },
        update: {},
        create: {
          name: "Geleia de Figo",
          slug: "geleias-figo",
          description: "Geleia artesanal de figo.",
          parentId: geleiasCategory.id,
          order: 3,
        },
      }),
      prisma.category.upsert({
        where: { slug: "chutneys" },
        update: {},
        create: {
          name: "Chutneys",
          slug: "chutneys",
          description: "Chutneys agridoces para acompanhar queijos e carnes.",
          parentId: geleiasCategory.id,
          order: 4,
        },
      }),
      prisma.category.upsert({
        where: { slug: "antepastos" },
        update: {},
        create: {
          name: "Antepastos",
          slug: "antepastos",
          description: "Antepastos de berinjela, pimentão, abobrinha e tomate seco.",
          parentId: geleiasCategory.id,
          order: 5,
        },
      }),
    ]);
  }

  // Create brands
  const brands = await Promise.all([
    prisma.brand.upsert({
      where: { slug: "empório-martini" },
      update: {},
      create: {
        name: "Empório Martini",
        slug: "empório-martini",
        description: "Nossa marca própria de produtos selecionados.",
      },
    }),
    prisma.brand.upsert({
      where: { slug: "casa-da-massa" },
      update: {},
      create: {
        name: "Casa da Massa",
        slug: "casa-da-massa",
        description: "Massas artesanais tradicionais italianas.",
      },
    }),
    prisma.brand.upsert({
      where: { slug: "geleias-da-vovo" },
      update: {},
      create: {
        name: "Geleias da Vovó",
        slug: "geleias-da-vovo",
        description: "Geleias artesanais com receitas de família.",
      },
    }),
    prisma.brand.upsert({
      where: { slug: "azeite-serra" },
      update: {},
      create: {
        name: "Azeite Serra",
        slug: "azeite-serra",
        description: "Azeites extravirgens premium da Serra da Mantiqueira.",
      },
    }),
  ]);
  console.log("✅ Marcas criadas:", brands.length);

  // Create demo products
  const emporioBrand = brands.find(b => b.slug === "empório-martini");
  const casaDaMassa = brands.find(b => b.slug === "casa-da-massa");
  const geleiasDaVovo = brands.find(b => b.slug === "geleias-da-vovo");
  const azeiteSerra = brands.find(b => b.slug === "azeite-serra");

  const vinhosCat = await prisma.category.findUnique({ where: { slug: "vinhos" } });
  const massasCat = await prisma.category.findUnique({ where: { slug: "massas" } });
  const geleiasCat = await prisma.category.findUnique({ where: { slug: "geleias" } });
  const azeitesCat = await prisma.category.findUnique({ where: { slug: "azeites" } });
  const petiscosCat = await prisma.category.findUnique({ where: { slug: "petiscos" } });

  const demoProducts = [
    // Vinhos
    {
      name: "Vinho Tinto Reserva Cabernet Sauvignon",
      slug: "vinho-tinto-reserva-cabernet-sauvignon",
      description: "Vinho tinto encorpado com notas de frutas negras, especiarias e toque de baunilha. Envelhecido 12 meses em barrica de carvalho francês.",
      shortDescription: "Encorpado, notas de frutas negras e especiarias",
      price: 89.90,
      compareAtPrice: 110.00,
      weight: null,
      volume: "750ml",
      origin: "Mendoza, Argentina",
      ingredients: "Uvas Cabernet Sauvignon, antioxidante INS 220",
      sku: "VIN-TIN-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: vinhosCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/vinho-tinto-reserva.jpg", alt: "Vinho Tinto Reserva Cabernet Sauvignon", position: 0 }],
    },
    {
      name: "Vinho Branco Chardonnay",
      slug: "vinho-branco-chardonnay",
      description: "Vinho branco elegante com aromas de frutas tropicais, cítricos e leve toque amanteigado. Perfeito para frutos do mar.",
      shortDescription: "Elegante, notas tropicais e toque amanteigado",
      price: 65.90,
      compareAtPrice: null,
      weight: null,
      volume: "750ml",
      origin: "Vale Central, Chile",
      ingredients: "Uvas Chardonnay, antioxidante INS 220",
      sku: "VIN-BRA-001",
      isActive: true,
      isFeatured: false,
      showWithoutPrice: false,
      categoryId: vinhosCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/vinho-branco-chardonnay.jpg", alt: "Vinho Branco Chardonnay", position: 0 }],
    },
    {
      name: "Espumante Brut Rosé",
      slug: "espumante-brut-rose",
      description: "Espumante brut rosé delicado com perlage fina e persistente. Notas de morango, framboesa e flores brancas.",
      shortDescription: "Delicado, perlage fina, notas de frutas vermelhas",
      price: 78.90,
      compareAtPrice: null,
      weight: null,
      volume: "750ml",
      origin: "Serra Gaúcha, Brasil",
      ingredients: "Uvas Pinot Noir e Chardonnay, antioxidante INS 220",
      sku: "VIN-ESP-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: vinhosCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/espumante-brut-rose.jpg", alt: "Espumante Brut Rosé", position: 0 }],
    },

    // Massas
    {
      name: "Fettuccine Artesanal com Ovos",
      slug: "fettuccine-artesanal-com-ovos",
      description: "Massa fresca artesanal feita com ovos caipiras e farinha de trigo especial. Textura perfeita para molhos cremosos.",
      shortDescription: "Massa fresca com ovos caipiras",
      price: 28.90,
      compareAtPrice: null,
      weight: "500g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Farinha de trigo, ovos caipiras, água, sal",
      sku: "MAS-FET-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: massasCat?.id,
      brandId: casaDaMassa?.id,
      images: [{ url: "/images/products/fettuccine-artesanal.jpg", alt: "Fettuccine Artesanal com Ovos", position: 0 }],
    },
    {
      name: "Pappardelle al Limone",
      slug: "pappardelle-al-limone",
      description: "Massa longa artesanal com raspas de limão siciliano. Refrescante e aromática, ideal para molhos leves de frutos do mar.",
      shortDescription: "Com raspas de limão siciliano",
      price: 32.90,
      compareAtPrice: null,
      weight: "400g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Farinha de trigo, ovos, limão siciliano, água, sal",
      sku: "MAS-PAP-001",
      isActive: true,
      isFeatured: false,
      showWithoutPrice: false,
      categoryId: massasCat?.id,
      brandId: casaDaMassa?.id,
      images: [{ url: "/images/products/pappardelle-limone.jpg", alt: "Pappardelle al Limone", position: 0 }],
    },
    {
      name: "Risoto de Funghi Porcini",
      slug: "risoto-de-funghi-porcini",
      description: "Kit completo para risoto cremoso com funghi porcini desidratados. Inclui arroz arbório, funghi e caldo de legumes artesanal.",
      shortDescription: "Kit com arroz arbório e funghi porcini",
      price: 45.90,
      compareAtPrice: null,
      weight: "350g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Arroz arbório, funghi porcini desidratado, caldo de legumes, cebola, alho, sal",
      sku: "MAS-RIS-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: massasCat?.id,
      brandId: casaDaMassa?.id,
      images: [{ url: "/images/products/risoto-funghi.jpg", alt: "Risoto de Funghi Porcini", position: 0 }],
    },

    // Geleias
    {
      name: "Geleia de Morango com Pedaços",
      slug: "geleia-de-morango-com-pedacos",
      description: "Geleia artesanal de morangos frescos com pedaços generosos da fruta. Baixo teor de açúcar, sabor intenso.",
      shortDescription: "Morangos frescos com pedaços, baixo açúcar",
      price: 24.90,
      compareAtPrice: null,
      weight: "220g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Morango, açúcar demerara, suco de limão, pectina natural",
      sku: "GEL-MOR-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: geleiasCat?.id,
      brandId: geleiasDaVovo?.id,
      images: [{ url: "/images/products/geleia-morango.jpg", alt: "Geleia de Morango com Pedaços", position: 0 }],
    },
    {
      name: "Geleia de Damasco Artesanal",
      slug: "geleia-de-damasco-artesanal",
      description: "Geleia de damascos maduros selecionados, textura aveludada e sabor equilibrado entre doce e ácido.",
      shortDescription: "Damascos maduros, textura aveludada",
      price: 26.90,
      compareAtPrice: null,
      weight: "220g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Damasco, açúcar demerara, suco de limão, pectina natural",
      sku: "GEL-DAM-001",
      isActive: true,
      isFeatured: false,
      showWithoutPrice: false,
      categoryId: geleiasCat?.id,
      brandId: geleiasDaVovo?.id,
      images: [{ url: "/images/products/geleia-damasco.jpg", alt: "Geleia de Damasco Artesanal", position: 0 }],
    },
    {
      name: "Antepasto de Berinjela",
      slug: "antepasto-de-berinjela",
      description: "Antepasto tradicional de berinjela grelhada, alho, ervas e azeite extravirgem. Perfeito para bruschettas.",
      shortDescription: "Berinjela grelhada, alho, ervas e azeite extravirgem",
      price: 28.90,
      compareAtPrice: null,
      weight: "180g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Berinjela, azeite extravirgem, alho, pimentão, ervas, sal, vinagre de maçã",
      sku: "GEL-ANT-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: geleiasCat?.id,
      brandId: geleiasDaVovo?.id,
      images: [{ url: "/images/products/antepasto-berinjela.jpg", alt: "Antepasto de Berinjela", position: 0 }],
    },

    // Azeites
    {
      name: "Azeite Extravirgem Arbequina",
      slug: "azeite-extravirgem-arbequina",
      description: "Azeite extravirgem monovarietal Arbequina, colheita precoce. Notas de maçã verde, amêndoa e ervas frescas. Acidez 0,2%.",
      shortDescription: "Monovarietal Arbequina, acidez 0,2%",
      price: 68.90,
      compareAtPrice: null,
      weight: null,
      volume: "500ml",
      origin: "Serra da Mantiqueira, Brasil",
      ingredients: "Azeitonas Arbequina",
      sku: "AZE-ARB-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: azeitesCat?.id,
      brandId: azeiteSerra?.id,
      images: [{ url: "/images/products/azeite-arbequina.jpg", alt: "Azeite Extravirgem Arbequina", position: 0 }],
    },
    {
      name: "Aceto Balsâmico Tradizionale 12 Anos",
      slug: "aceto-balsamico-tradizionale-12-anos",
      description: "Aceto balsâmico tradicional de Modena envelhecido 12 anos. Denso, complexo, notas de madeira, frutas secas e mel.",
      shortDescription: "Envelhecido 12 anos, denso e complexo",
      price: 145.90,
      compareAtPrice: null,
      weight: null,
      volume: "250ml",
      origin: "Modena, Itália",
      ingredients: "Mosto de uva cozido, vinagre de vinho",
      sku: "AZE-ACE-001",
      isActive: true,
      isFeatured: false,
      showWithoutPrice: false,
      categoryId: azeitesCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/aceto-balsamico.jpg", alt: "Aceto Balsâmico Tradizionale 12 Anos", position: 0 }],
    },

    // Petiscos
    {
      name: "Grissini Artesanais com Alecrim",
      slug: "grissini-artesanais-com-alecrim",
      description: "Grissinis crocantes feitos artesanalmente com farinha especial, azeite extravirgem e alecrim fresco.",
      shortDescription: "Crocantes, azeite extravirgem e alecrim fresco",
      price: 18.90,
      compareAtPrice: null,
      weight: "120g",
      volume: null,
      origin: "São Paulo, Brasil",
      ingredients: "Farinha de trigo, azeite extravirgem, alecrim, fermento natural, sal",
      sku: "PET-GRI-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: petiscosCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/grissini-alecrim.jpg", alt: "Grissini Artesanais com Alecrim", position: 0 }],
    },
    {
      name: "Castanhas de Caju Torradas com Sal Rosa",
      slug: "castanhas-de-caju-torradas-com-sal-rosa",
      description: "Castanhas de caju selecionadas, torradas na hora e finalizadas com sal rosa do Himalaia.",
      shortDescription: "Selecionadas, torradas na hora, sal rosa",
      price: 32.90,
      compareAtPrice: null,
      weight: "150g",
      volume: null,
      origin: "Nordeste, Brasil",
      ingredients: "Castanha de caju, sal rosa do Himalaia",
      sku: "PET-CAJ-001",
      isActive: true,
      isFeatured: false,
      showWithoutPrice: false,
      categoryId: petiscosCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/castanhas-caju.jpg", alt: "Castanhas de Caju Torradas com Sal Rosa", position: 0 }],
    },
    {
      name: "Chocolate Amargo 70% Cacau",
      slug: "chocolate-amargo-70-cacau",
      description: "Chocolate bean-to-bar 70% cacau, notas de frutas vermelhas e final longo. Cacau de origem única da Bahia.",
      shortDescription: "Bean-to-bar, cacau da Bahia, notas frutadas",
      price: 26.90,
      compareAtPrice: null,
      weight: "80g",
      volume: null,
      origin: "Bahia, Brasil",
      ingredients: "Cacau, açúcar demerara, manteiga de cacau, lecitina de girassol",
      sku: "PET-CHO-001",
      isActive: true,
      isFeatured: true,
      showWithoutPrice: false,
      categoryId: petiscosCat?.id,
      brandId: emporioBrand?.id,
      images: [{ url: "/images/products/chocolate-70.jpg", alt: "Chocolate Amargo 70% Cacau", position: 0 }],
    },
  ];

  for (const productData of demoProducts) {
    const { images, ...product } = productData;
    if (!product.categoryId) continue;

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...product,
        categoryId: product.categoryId as string,
        images: {
          create: images.map((img, index) => ({
            url: img.url,
            alt: img.alt,
            position: index,
          })),
        },
      },
    });
  }
  console.log("✅ Produtos demo criados:", demoProducts.length);

  // Create demo baskets
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { id: true, name: true, price: true },
  });

  const productMap = new Map(products.map(p => [p.name, p]));

  const baskets = [
    {
      name: "Cesta Café da Manhã Especial",
      slug: "cesta-cafe-da-manha-especial",
      description: "Uma experiência completa de café da manhã com pães artesanais, geleias, queijos, frutas e bebidas quentes.",
      shortDescription: "Pães, geleias, queijos, frutas e bebidas",
      type: "INDIVIDUAL" as const,
      price: 89.90,
      compareAtPrice: null,
      image: "/images/baskets/banner-individual.png",
      isActive: true,
      isFeatured: true,
      compositionNote: "Composição pode variar conforme disponibilidade dos produtos artesanais.",
      items: [
        { productName: "Geleia de Morango com Pedaços", quantity: 1 },
        { productName: "Grissini Artesanais com Alecrim", quantity: 1 },
        { productName: "Castanhas de Caju Torradas com Sal Rosa", quantity: 1 },
      ],
    },
    {
      name: "Cesta Queijos e Vinhos",
      slug: "cesta-queijos-e-vinhos",
      description: "Seleção harmonizada de queijos artesanais e vinho tinto reserva para uma noite especial.",
      shortDescription: "Queijos artesanais + vinho tinto reserva",
      type: "DUO" as const,
      price: 189.90,
      compareAtPrice: 220.00,
      image: "/images/baskets/banner-dois.png",
      isActive: true,
      isFeatured: true,
      compositionNote: "Queijos sujeitos a disponibilidade sazonal. Vinho pode ser substituído por similar.",
      items: [
        { productName: "Vinho Tinto Reserva Cabernet Sauvignon", quantity: 1 },
        { productName: "Geleia de Damasco Artesanal", quantity: 1 },
        { productName: "Grissini Artesanais com Alecrim", quantity: 1 },
        { productName: "Castanhas de Caju Torradas com Sal Rosa", quantity: 1 },
      ],
    },
    {
      name: "Cesta Pasta Night",
      slug: "cesta-pasta-night",
      description: "Tudo para um jantar italiano perfeito: massa artesanal, molho gourmet, azeite e queijo.",
      shortDescription: "Massa artesanal, molho, azeite e queijo",
      type: "DUO" as const,
      price: 156.90,
      compareAtPrice: null,
      image: "/images/baskets/cestas.png",
      isActive: true,
      isFeatured: false,
      compositionNote: "Massa fresca sujeita a disponibilidade. Molho pode variar entre opções disponíveis.",
      items: [
        { productName: "Fettuccine Artesanal com Ovos", quantity: 1 },
        { productName: "Azeite Extravirgem Arbequina", quantity: 1 },
        { productName: "Antepasto de Berinjela", quantity: 1 },
        { productName: "Chocolate Amargo 70% Cacau", quantity: 1 },
      ],
    },
    {
      name: "Cesta Doces Momentos",
      slug: "cesta-doces-momentos",
      description: "Seleção de doces artesanais para adoçar o dia: geleias, chocolate, biscoitos e frutas secas.",
      shortDescription: "Geleias, chocolate, biscoitos e frutas secas",
      type: "INDIVIDUAL" as const,
      price: 78.90,
      compareAtPrice: null,
      image: "/images/baskets/banner-individual.png",
      isActive: true,
      isFeatured: false,
      compositionNote: "Doces artesanais variam conforme produção da semana.",
      items: [
        { productName: "Geleia de Morango com Pedaços", quantity: 1 },
        { productName: "Chocolate Amargo 70% Cacau", quantity: 1 },
        { productName: "Castanhas de Caju Torradas com Sal Rosa", quantity: 1 },
      ],
    },
  ];

  for (const basketData of baskets) {
    const { items, ...basket } = basketData;
    const createdBasket = await prisma.basket.upsert({
      where: { slug: basket.slug },
      update: {},
      create: basket,
    });

    for (const item of items) {
      const product = productMap.get(item.productName);
      if (product) {
        const existing = await prisma.basketItem.findFirst({
          where: {
            basketId: createdBasket.id,
            productId: product.id,
          },
        });
        if (existing) {
          await prisma.basketItem.update({
            where: { id: existing.id },
            data: { quantity: item.quantity },
          });
        } else {
          await prisma.basketItem.create({
            data: {
              basketId: createdBasket.id,
              productId: product.id,
              quantity: item.quantity,
            },
          });
        }
      }
    }
  }
  console.log("✅ Cestas demo criadas:", baskets.length);

  // Create default settings
  const defaultSettings = [
    { key: "storeName", value: "Empório Martini", type: "STRING" as const, description: "Nome da loja" },
    { key: "storeDescription", value: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.", type: "STRING" as const, description: "Descrição/tagline da loja" },
    { key: "whatsapp", value: "5511999999999", type: "STRING" as const, description: "WhatsApp para pedidos (com DDD, só números)" },
    { key: "instagram", value: "https://instagram.com/empório-martini", type: "STRING" as const, description: "URL do Instagram" },
    { key: "email", value: "contato@emporiomartini.com.br", type: "STRING" as const, description: "E-mail de contato" },
    { key: "address", value: "Rua das Flores, 123 - Vila Madalena, São Paulo - SP", type: "STRING" as const, description: "Endereço físico" },
    { key: "businessHours", value: "Seg a Sex: 9h às 18h | Sáb: 9h às 14h", type: "STRING" as const, description: "Horário de atendimento" },
    { key: "deliveryInfo", value: "Entrega em até 2 dias úteis para São Paulo capital. Consulte prazos para outras regiões.", type: "STRING" as const, description: "Informações de entrega" },
    { key: "deliveryRegions", value: "São Paulo, Grande São Paulo", type: "STRING" as const, description: "Regiões atendidas" },
    { key: "aboutText", value: "O Empório Martini nasceu da paixão por gastronomia e da vontade de compartilhar experiências únicas através de produtos selecionados com carinho.", type: "STRING" as const, description: "Texto institucional (Nossa História)" },
    { key: "heroTitle", value: "Pequenos detalhes, grandes experiências", type: "STRING" as const, description: "Título do Hero (Homepage)" },
    { key: "heroSubtitle", value: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.", type: "STRING" as const, description: "Subtítulo do Hero" },
    { key: "heroImage", value: "/images/hero/hero.png", type: "STRING" as const, description: "Imagem do Hero" },
    { key: "seoTitle", value: "Empório Martini — Empório Gourmet & Cestas Especiais", type: "STRING" as const, description: "Título SEO" },
    { key: "seoDescription", value: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.", type: "STRING" as const, description: "Descrição SEO" },
    { key: "googleAnalyticsId", value: "", type: "STRING" as const, description: "Google Analytics ID" },
    { key: "metaPixelId", value: "", type: "STRING" as const, description: "Meta Pixel ID" },
  ];

  for (const setting of defaultSettings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log("✅ Configurações padrão criadas:", defaultSettings.length);

  console.log("🎉 Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });