import { create } from "zustand";

// Exercice 3 : quantité maximale par article
const QUANTITE_MAX = 10;

// Un article du panier : { id, nom, prix, quantite }
export const usePanier = create((set) => ({
  // 1. L'état : le panier commence vide
  articles: [],

  // 2. Les actions : les seules façons de modifier le panier

  // Ajouter un produit (ou +quantite s'il est déjà dans le panier)
  // quantite vaut 1 par défaut ; l'écran Détails peut en ajouter plusieurs
  ajouter: (produit, quantite = 1) =>
    set((state) => {
      const existe = state.articles.find((a) => a.id === produit.id);
      if (existe) {
        return {
          articles: state.articles.map((a) =>
            a.id === produit.id
              ? { ...a, quantite: Math.min(QUANTITE_MAX, a.quantite + quantite) }
              : a
          ),
        };
      }
      return {
        articles: [
          ...state.articles,
          {
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            quantite: Math.min(QUANTITE_MAX, quantite),
          },
        ],
      };
    }),

  // Enlever 1 (l'article disparaît quand sa quantité arrive à 0)
  diminuer: (id) =>
    set((state) => ({
      articles: state.articles
        .map((a) => (a.id === id ? { ...a, quantite: a.quantite - 1 } : a))
        .filter((a) => a.quantite > 0),
    })),

  // Supprimer complètement un article
  retirer: (id) =>
    set((state) => ({
      articles: state.articles.filter((a) => a.id !== id),
    })),

  // Vider tout le panier
  vider: () => set({ articles: [] }),
}));
