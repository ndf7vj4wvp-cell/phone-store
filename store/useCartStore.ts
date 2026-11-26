import { create } from 'zustand';

// On définit à quoi ressemble un produit
export type Product = {
  id: number;
  nom: string;
  prix: number; // On utilise des nombres pour les calculs
  image: string;
};

// On définit ce que notre panier peut faire
type CartStore = {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
};

// Création du store
export const useCartStore = create<CartStore>((set) => ({
  items: [], // Le panier est vide au départ
  addItem: (product) => set((state) => {
    // On vérifie si le produit est déjà dans le panier
    const existingItem = state.items.find((item) => item.id === product.id);
    if (existingItem) {
      return state; // S'il y est déjà, on ne fait rien (pour simplifier)
    }
    return { items: [...state.items, product] }; // Sinon, on l'ajoute
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id)
  })),
  clearCart: () => set({ items: [] }),
}));