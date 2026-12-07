import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "./ProductDetail";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return { title: "Produto não encontrado" };
    const product = await res.json();
    return {
      title: product.name,
      description: product.shortDescription || product.description || undefined,
      openGraph: {
        title: product.name,
        description: product.shortDescription || product.description || undefined,
        images: product.images?.[0]?.url ? [{ url: product.images[0].url }] : [],
        type: "website",
      },
    };
  } catch {
    return { title: "Produto não encontrado" };
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}