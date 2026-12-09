import TemasCarousel from "@/components/temas/TemasCarousel";
import Vestuario from "@/components/vestuario/Vestuario";
export const metadata = { title: "Temas — Space Shop Itapeva" };
export default function Page() { return <><TemasCarousel /><Vestuario limite={4} /></>; }
