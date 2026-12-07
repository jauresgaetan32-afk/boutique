import { useState } from 'react';
import { X, Save, UserPlus } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface VendeurFormProps {
  onClose: () => void;
}

export default function VendeurForm({ onClose }: VendeurFormProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation basique côté frontend (le backend fera le reste)
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    // Logique d'envoi à l'API Django ici
    // api.post('/utilisateurs/', { username, password, role: 'VENDEUR' })
    console.log("Vendeur ajouté");
    onClose(); 
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        
        {/* En-tête de la modale */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-boutiko-light rounded-lg text-boutiko">
              <UserPlus size={20} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Ajouter un vendeur</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-danger transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Corps du formulaire */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input 
            label="Nom d'utilisateur" 
            placeholder="Ex: jean_vendeur" 
            required 
          />
          
          <Input 
            label="Mot de passe" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />

          <Input 
            label="Confirmer le mot de passe" 
            type="password" 
            placeholder="••••••••" 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required 
          />

          {error && (
            <div className="p-3 bg-red-50 text-danger text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <p className="text-xs text-gray-500 mt-2">
            Le vendeur aura accès à la caisse et aux clients, mais ne pourra pas voir les bénéfices ni modifier les produits.
          </p>

          {/* Pied de la modale */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 mt-6">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" className="flex items-center gap-2">
              <Save size={18} /> Créer le vendeur
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}