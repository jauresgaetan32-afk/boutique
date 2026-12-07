import { ArrowDownToLine } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

export default function EntreeStock() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Entrée de stock</h2>

      <Card title="Enregistrer un achat chez un fournisseur">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Produit</label>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko">
                <option>Sélectionner un produit</option>
                <option>Huile Diamar 1L</option>
                <option>Savon Kirk</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Fournisseur</label>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko">
                <option>Sélectionner un fournisseur</option>
                <option>Grossiste Douala</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Quantité reçue" type="number" placeholder="0" />
            <Input label="Prix d'achat unitaire (FCFA)" type="number" placeholder="0" />
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-medium text-gray-700">Note (Optionnel)</label>
             <textarea className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko h-24 resize-none" placeholder="Ex: Livraison du 12 décembre..."></textarea>
          </div>

          <div className="flex justify-end pt-4">
            <Button className="flex items-center gap-2 bg-success hover:bg-green-700">
              <ArrowDownToLine size={18} /> Valider l'entrée
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}