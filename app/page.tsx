import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { ArrowRight, ShieldCheck, Truck, Smartphone } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <main className="flex-grow container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
          Les meilleurs <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">téléphones</span><br /> au meilleur prix.
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Découvrez notre sélection de smartphones et d'accessoires dernier cri. Livraison rapide et garantie.
        </p>
        
        <Link 
          href="/products" 
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
          Découvrir la boutique
          <ArrowRight size={20} />
        </Link>

        {/* Section Avantages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-4xl mx-auto text-left">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <Truck className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Livraison Rapide</h3>
            <p className="text-slate-500">Recevez vos produits en 24h à 48h partout au Sénégal.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <ShieldCheck className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Garantie 1 An</h3>
            <p className="text-slate-500">Tous nos téléphones sont neufs et garantis officiellement.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <Smartphone className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Derniers Modèles</h3>
            <p className="text-slate-500">Une sélection des dernières nouveautés tech disponibles.</p>
          </div>
        </div>
      </main>
    </div>
  );
}