import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/app/components/store/ProductDetailClient";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { getKit, KITS } from "@/lib/catalog";
import { productSchemaForKit } from "@/lib/schemas";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ product: string }> };

export async function generateStaticParams() {
  return KITS.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product: slug } = await params;
  const p = getKit(slug);
  if (!p) return { title: "Product" };
  return buildMetadata({
    title: `${p.name} | M2C2 Store`,
    description: p.shortDescription,
    path: `/store/${slug}`,
    openGraphType: "website",
  });
}

export default async function ProductPage({ params }: Props) {
  const { product: slug } = await params;
  const kit = getKit(slug);
  if (!kit) notFound();

  return (
    <>
      <JsonLd data={productSchemaForKit(kit)} />
      <ProductDetailClient kit={kit} />
    </>
  );
}
