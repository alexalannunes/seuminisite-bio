import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-body",
});

export const metadata = {
  title: "Seu MiniSite | Modelos de página de bio prontos",
  description:
    "20 modelos de minisite para a bio do Instagram, um para cada profissão. Veja o modelo funcionando e peça o seu pelo WhatsApp.",
  openGraph: {
    title: "Seu MiniSite | Modelos de página de bio prontos",
    description:
      "Sua bio profissional em minutos: escolha o modelo da sua profissão, veja funcionando e peça pelo WhatsApp.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
