import Navbar from "./components/Navbar"; // Ajusta la ruta según tu carpeta
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      {" "}
      {/* Agregué scroll-smooth para los saltos de ancla */}
      <body className="antialiased text-slate-900 bg-slate-50">
        <Navbar />
        <main>{children}</main>
        {/* Aquí podrías poner un Footer más adelante */}
      </body>
    </html>
  );
}
