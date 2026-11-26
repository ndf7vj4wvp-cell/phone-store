'use client'; // Très important : ce composant utilise l'interactivité du navigateur

import Link from 'next/link';
import { Smartphone, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function Navbar() {
  // On récupère le nombre d'articles depuis notre store
  const cartCount = useCartStore((state) => state.items.length);

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-blue-400 hover:text-blue-300 transition">
          <Smartphone size={28} />
          TechPhone
        </Link>
        <div className="flex items-center space-x-6 font-medium">
          <Link href="/" className="hover:text-blue-400 transition-colors">Accueil</Link>
          <Link href="/products" className="hover:text-blue-400 transition-colors">Boutique</Link>
          <Link href="/cart" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full transition-colors">
            <ShoppingCart size={18} />
            Panier ({cartCount})
          </Link>
        </div>
      </div>
    </nav>
  );
}