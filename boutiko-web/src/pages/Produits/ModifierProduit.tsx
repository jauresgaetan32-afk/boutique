import { X, Save, AlertCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

interface ModifierProduitProps {
  produit: {
    id: number;
    nom: string;
    reference: string;
    categorie: string;
    prix_achat: number;
    prix_vente: number;
    seuil_alerte: number;
    quantite_stock?: number;
  };
  onClose: () => void;
}

export default function ModifierProduit({ produit, onClose }: ModifierProduitProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique de mise à jour (PUT/PATCH) vers l'API Django
    // Exemple : api.put(`/produits/${produit.id}/`, data)
    console.log(`Modification du produit #${produit.id} enregistrée.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
        
        {/* En-tête */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Modifier le produit</h2>
            <p className="text-sm text-gray-500 mt-1">ID: #{produit.id} · {produit.reference}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-danger transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Corps du formulaire */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Nom du produit" 
              defaultValue={produit.nom} 
              required 
            />
            <Input 
              label="Référence" 
              defaultValue={produit.reference} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Catégorie</label>
              <select 
                defaultValue={produit.categorie}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko"
              >
                <option value="Épicerie">Épicerie</option>
                <option value="Hygiène">Hygiène</option>
                <option value="Boissons">Boissons</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Fournisseur (Optionnel)</label>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko">
                <option value="">Sélectionner un fournisseur</option>
                <option value="1">Grossiste Douala</option>
                <option value="2">Ets La Foi</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input 
              label="Prix d'achat (FCFA)" 
              type="number" 
              defaultValue={produit.prix_achat} 
              required 
            />
            <Input 
              label="Prix de vente (FCFA)" 
              type="number" 
              defaultValue={produit.prix_vente} 
              required 
            />
            <Input 
              label="Seuil d'alerte" 
              type="number" 
              defaultValue={produit.seuil_alerte} 
              required 
            />
          </div>

          {/* Note d'information */}
          <div className="flex gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100">
            <AlertCircle className="text-action shrink-0" size={20} />
            <p className="text-sm text-gray-600">
              Le stock actuel (<strong>{produit.quantite_stock || 0} unités</strong>) ne peut pas être modifié ici. 
              Utilisez la page <strong>"Entrée de stock"</strong> ou <strong>"Ajustement"</strong> pour corriger la quantité.
            </p>
          </div>

          {/* Pied de la modale */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" className="flex items-center gap-2">
              <Save size={18} /> Enregistrer les modifications
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}