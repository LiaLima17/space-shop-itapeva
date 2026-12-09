import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ThemeProvider from "@/components/ui/ThemeProvider";
import EasterEggs from "@/components/ui/EasterEggs";
import { loja, whatsappUrl } from "@/lib/data/loja";

export const metadata = {
  title: "Space Shop Itapeva — prévia do site",
  description: "Games, geek, celulares, acessórios, colecionáveis e presentes em Itapeva/SP. Prévia conceito.",
  icons: { icon: "/logo/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <a className="whats-float" href={whatsappUrl("Oi! Vim pela prévia do site da Space Shop.")} target="_blank" rel="noreferrer" aria-label={`WhatsApp da loja ${loja.whatsappLabel}`}>WhatsApp</a>
          <EasterEggs />
        </ThemeProvider>
      </body>
    </html>
  );
}
