import { Metadata } from "next";
import { brand } from "@/lib/brand";
import { CestasPage } from "./CestasPage";

export const metadata: Metadata = {
  title: "Cestas Gourmet",
  description: "Cestas artesanais montadas com produtos selecionados: Individual, Para Dois e Monte Sua Cesta personalizada.",
};

export default function CestasLayout() {
  return <CestasPage />;
}