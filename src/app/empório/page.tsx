import { Metadata } from "next";
import { brand } from "@/lib/brand";
import { EmpórioPage } from "./EmpórioPage";

export const metadata: Metadata = {
  title: "Nosso Empório",
  description: "Descubra nossa seleção completa de produtos gourmet: vinhos, massas, geleias, azeites e muito mais.",
};

export default function EmpórioLayout() {
  return <EmpórioPage />;
}