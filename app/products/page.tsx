'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase'; // On importe notre connexion à la base

export default function Products() {
  const [produits, setProduits] = useState<any[]>([]); // On crée un état pour stocker les produits
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  // Cette fonction s'exécute au chargement de la page
  useEffect(() => {
    async function fetchProducts() {
      // On demande à Supabase de nous donner tous les produits de la table "products"
      const { data, error } = await supabase.from('products').select('*');
      
      if (error) {
        console.error("Erreur de chargement :", error);
      } else {
        setProduits(data || []);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const handleAddToCart = (produit: any) => {
    addItem({ id: produit.id, nom: produit.name, prix: produit.price, image: produit.image_url });
    toast.success(`${produit.name} ajouté !`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-xl text-slate-600 animate-pulse">Chargement des produits...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-10">Notre Boutique</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {produits.map((produit) => (
            <div key={produit.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 group flex flex-col">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={produit.image_url} 
                  alt={produit.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-4 left-4 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {produit.category}
                </span>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-2">{produit.name}</h2>
                  <p className="text-2xl font-extrabold text-blue-600 mb-6">{produit.price} €</p>
                </div>
                <button 
                  onClick={() => handleAddToCart(produit)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl hover:bg-blue-600 transition-colors font-medium"
                >
                  <ShoppingCart size={20} />
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}