import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import ModifierProduit from './ModifierProduit'; // 1. Import de la modale

// Données fictives pour l'affichage
const produitsFictifs = [
  { id: 1, nom: 'Huile Diamar 1L', reference: 'HUI-001', categorie: 'Épicerie', prix_vente: 1500, prix_achat: 1200, quantite_stock: 3, seuil_alerte: 5, actif: true },
  { id: 2, nom: 'Savon Kirk', reference: 'SAV-002', categorie: 'Hygiène', prix_vente: 500, prix_achat: 350, quantite_stock: 2, seuil_alerte: 10, actif: true },
  { id: 3, nom: 'Sucre 1kg', reference: 'SUC-003', categorie: 'Épicerie', prix_vente: 800, prix_achat: 600, quantite_stock: 50, seuil_alerte: 10, actif: true },
];

export default function ListeProduits() {
  // 2. État pour stocker le produit à modifier
  const [produitAModifier, setProduitAModifier] = useState<any>(null);

  const handleSupprimer = (id: number) => {
    if (window.confirm("Voulez-vous vraiment désactiver ce produit ? (Il ne sera plus vendable)")) {
      console.log("Produit désactivé :", id);
      // Plus tard : api.patch(`/produits/${id}/`, { actif: false })
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec bouton d'ajout */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Produits</h2>
        <Link to="/produits/nouveau">
          <Button variant="secondary" className="flex items-center gap-2">
            <Plus size={18} /> Nouveau produit
          </Button>
        </Link>
      </div>

      <Card>
        {/* Barre de recherche */}
        <div className="mb-6 flex gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Search size={18} />
            </div>
            <Input placeholder="Rechercher un produit..." className="pl-10" />
          </div>
        </div>

        {/* Tableau des produits */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="pb-3 font-medium">Produit</th>
                <th className="pb-3 font-medium">Catégorie</th>
                <th className="pb-3 font-medium text-right">Prix de vente</th>
                <th className="pb-3 font-medium text-center">Stock</th>
                <th className="pb-3 font-medium text-center">Statut</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {produitsFictifs.map((produit) => (
                <tr key={produit.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4">
                    <p className="font-medium text-gray-800">{produit.nom}</p>
                    <p className="text-xs text-gray-400">{produit.reference}</p>
                  </td>
                  <td className="py-4 text-sm text-gray-600">{produit.categorie}</td>
                  <td className="py-4 text-sm font-medium text-gray-800 text-right">
                    {produit.prix_vente.toLocaleString('fr-FR')} FCFA
                  </td>
                  <td className="py-4 text-center">
                    <span className={`font-bold ${produit.quantite_stock <= produit.seuil_alerte ? 'text-danger' : 'text-gray-800'}`}>
                      {produit.quantite_stock}
                    </span>
                  </td>
                  <td className="py-4 text-center">
                    {produit.quantite_stock <= produit.seuil_alerte ? (
                      <Badge variant="danger">Stock faible</Badge>
                    ) : (
                      <Badge variant="success">En stock</Badge>
                    )}
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {/* 3. Le bouton Modifier remplace le Link et ouvre la modale */}
                      <button 
                        onClick={() => setProduitAModifier(produit)}
                        className="p-2 text-gray-400 hover:text-boutiko transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleSupprimer(produit.id)}
                        className="p-2 text-gray-400 hover:text-danger transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 4. Affichage de la modale si un produit est sélectionné */}
      {produitAModifier && (
        <ModifierProduit 
          produit={produitAModifier} 
          onClose={() => setProduitAModifier(null)} 
        />
      )}
    </div>
  );
}