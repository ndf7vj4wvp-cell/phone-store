import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function Success() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg">
        <CheckCircle className="text-green-500 mx-auto mb-6" size={64} />
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Merci pour votre commande !</h1>
        <p className="text-slate-600 mb-8">Votre paiement a bien été pris en compte. Vous recevrez une confirmation par email.</p>
        <Link href="/" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}