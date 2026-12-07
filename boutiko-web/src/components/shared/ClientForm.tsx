import { X, Save } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface ClientFormProps {
  onClose: () => void;
}

export default function ClientForm({ onClose }: ClientFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi à l'API Django ici
    console.log("Client ajouté");
    onClose(); // Ferme la modale après succès
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        
        {/* En-tête de la modale */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Nouveau client</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-danger transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Corps du formulaire */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input 
            label="Nom complet" 
            placeholder="Ex: Paul Essomba" 
            required 
          />
          
          <Input 
            label="Numéro de téléphone" 
            type="tel" 
            placeholder="Ex: 690 00 00 00" 
            required 
          />
          
          <Input 
            label="Adresse (Optionnel)" 
            placeholder="Ex: Quartier Mvog-Ada" 
          />

          <div className="pt-2">
            <Input 
              label="Plafond de crédit (FCFA) - Optionnel" 
              type="number" 
              placeholder="Ex: 50000" 
            />
            <p className="text-xs text-gray-500 mt-1">
              Laissez vide si vous ne souhaitez pas limiter le crédit de ce client.
            </p>
          </div>

          {/* Pied de la modale avec actions */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 mt-6">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" className="flex items-center gap-2">
              <Save size={18} /> Enregistrer
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}