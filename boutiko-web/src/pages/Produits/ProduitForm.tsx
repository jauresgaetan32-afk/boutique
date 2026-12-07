import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, X } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

interface ProduitFormProps {
  produitInitial?: any; // Si présent, on est en mode modification
  onClose?: () => void; // Pour fermer la modale
}

export default function ProduitForm({ produitInitial, onClose }: ProduitFormProps) {
  const navigate = useNavigate();
  const isEditMode = !!produitInitial;

  const handleClose = () => {
    if (onClose) onClose();
    else navigate(-1);
  };

  const content = (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleClose(); }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="Nom du produit" defaultValue={produitInitial?.nom} placeholder="Ex: Huile Diamar 1L" />
        <Input label="Référence (Optionnel)" defaultValue={produitInitial?.reference} placeholder="Ex: HUI-001" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Catégorie</label>
          <select defaultValue={produitInitial?.categorie} className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko">
            <option>Épicerie</option>
            <option>Hygiène</option>
            <option>Boissons</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Fournisseur (Optionnel)</label>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko">
            <option value="">Sélectionner un fournisseur</option>
            <option>Grossiste Douala</option>
            <option>Ets La Foi</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Input label="Prix d'achat (FCFA)" type="number" defaultValue={produitInitial?.prix_achat} placeholder="0" />
        <Input label="Prix de vente (FCFA)" type="number" defaultValue={produitInitial?.prix_vente} placeholder="0" />
        <Input label="Seuil d'alerte" type="number" defaultValue={produitInitial?.seuil_alerte || 5} />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
        <Button type="submit" className="flex items-center gap-2">
          <Save size={18} /> {isEditMode ? 'Modifier' : 'Enregistrer'}
        </Button>
      </div>
    </form>
  );

  // Si on est en mode édition (modale)
  if (isEditMode) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">Modifier le produit</h2>
            <button onClick={handleClose} className="text-gray-400 hover:text-danger"><X size={24} /></button>
          </div>
          <div className="p-6">{content}</div>
        </div>
      </div>
    );
  }

  // Si on est en mode création (page entière via URL)
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Nouveau produit</h2>
      </div>
      <Card>{content}</Card>
    </div>
  );
}