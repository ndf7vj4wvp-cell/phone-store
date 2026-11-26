'use client';

import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { toast } from 'sonner';

export default function Cart() {
  const { items, removeItem } = useCartStore();
  
  const total = items.reduce((acc, item) => acc + item.prix, 0);

  // NOUVELLE FONCTION POUR LE PAIEMENT STRIPE
  const handleCheckout = async () => {
    toast.loading("Redirection vers le paiement sécurisé...");
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(`Erreur : ${errorData.error || "Problème serveur"}`);
        return;
      }

      const data = await response.json();
      
      if (data.url) {
        window.location.href = data.url; // Redirection vers Stripe
      } else {
        toast.error("Pas d'URL de paiement reçue.");
      }
    } catch (error) {
      toast.error("Erreur de connexion à l'API.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 flex-grow">
        <h1 className="text-4xl font-bold text-slate-800 mb-8">Votre Panier</h1>
        
        {items.length === 0 ? (
          /* Si le panier est vide */
          <div className="bg-white p-12 rounded-3xl shadow-sm text-center border border-slate-100 max-w-2xl mx-auto">
            <p className="text-slate-500 text-lg mb-6">Votre panier est actuellement vide.</p>
            <Link 
              href="/products" 
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-md"
            >
              <ArrowLeft size={20} /> 
              Retour à la boutique
            </Link>
          </div>
        ) : (
          /* Si le panier contient des articles */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Colonne de gauche : Liste des produits */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <img 
                    src={item.image} 
                    alt={item.nom} 
                    className="w-24 h-24 object-cover rounded-xl" 
                  />
                  <div className="flex-grow">
                    <h2 className="text-xl font-bold text-slate-800">{item.nom}</h2>
                    <p className="text-blue-600 font-bold text-lg">{item.prix} €</p>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)} 
                    className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    title="Supprimer l'article"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              ))}
            </div>

            {/* Colonne de droite : Résumé et Paiement */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit sticky top-24">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Résumé de la commande</h2>
              
              <div className="flex justify-between text-slate-600 mb-4 pb-4 border-b border-slate-100">
                <span>Sous-total</span>
                <span>{total} €</span>
              </div>
              
              <div className="flex justify-between text-xl font-bold text-slate-900 mb-8">
                <span>Total</span>
                <span>{total} €</span>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Passer au paiement
              </button>
            </div>
            
          </div>
        )}
      </main>
    </div>
  );
}