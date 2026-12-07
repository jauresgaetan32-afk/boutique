import { X, Save, Truck } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface FournisseurFormProps {
  fournisseurInitial?: any;
  onClose: () => void;
}

export default function FournisseurForm({ fournisseurInitial, onClose }: FournisseurFormProps) {
  const isEditMode = !!fournisseurInitial;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(isEditMode ? "Fournisseur modifié" : "Fournisseur ajouté");
    onClose(); 
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-boutiko-light rounded-lg text-boutiko">
              <Truck size={20} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              {isEditMode ? 'Modifier le fournisseur' : 'Nouveau fournisseur'}
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-danger transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input label="Nom du fournisseur" defaultValue={fournisseurInitial?.nom} placeholder="Ex: Grossiste Douala" required />
          <Input label="Numéro de téléphone" type="tel" defaultValue={fournisseurInitial?.telephone} placeholder="Ex: 690 00 00 00" />
          <Input label="Adresse (Optionnel)" defaultValue={fournisseurInitial?.adresse} placeholder="Ex: Marché Mokolo" />

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 mt-6">
            <Button type="button" variant="outline" onClick={onClose}>Annuler</Button>
            <Button type="submit" className="flex items-center gap-2">
              <Save size={18} /> {isEditMode ? 'Modifier' : 'Enregistrer'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}