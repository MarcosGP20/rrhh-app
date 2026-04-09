import Hero from "./components/Hero";
import Services from "./components/Services";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50">
      <main className="flex-1">
        <Hero />
        <Services />
      </main>
    </div>
  );
}
