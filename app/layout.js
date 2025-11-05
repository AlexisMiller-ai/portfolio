import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Portfólio - Alexis Gonçalves",
  description: "Currículo e portfólio desenvolvido em React/Next.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <main className="container main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
