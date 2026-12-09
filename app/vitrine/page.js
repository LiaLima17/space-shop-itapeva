import { Suspense } from "react";
import Vitrine from "@/components/vitrine/Vitrine";
import Categorias from "@/components/categorias/Categorias";
export const metadata = { title: "Vitrine — Space Shop Itapeva" };
export default function Page() { return <><Categorias /><Suspense><Vitrine /></Suspense></>; }
