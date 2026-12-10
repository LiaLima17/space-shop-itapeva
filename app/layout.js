import "./globals.css";
import Starfield from "@/components/space/Starfield";
import PromoBar from "@/components/space/PromoBar";
import Header from "@/components/space/Header";
import Footer from "@/components/space/Footer";
import FloatingWhatsApp from "@/components/space/FloatingWhatsApp";

export const metadata = {
  title: "Space Shop Itapeva — Games, Geek & Celulares",
  description:
    "Space Shop em Itapeva/SP: games, consoles, celulares, colecionáveis e presentes no Centro. Prévia conceito do site.",
  icons: { icon: "/logo/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Starfield />
        <PromoBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
