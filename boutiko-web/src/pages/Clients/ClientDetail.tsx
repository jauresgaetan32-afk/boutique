import { ArrowLeft, Wallet, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';

export default function ClientDetail() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Fiche Client</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Info Client */}
        <Card className="md:col-span-2">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Paul Essomba</h3>
              <p className="text-gray-500">690 00 00 00</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Solde dû total</p>
              <p className="text-2xl font-bold text-danger">12 000 FCFA</p>
            </div>
          </div>
        </Card>

        {/* Formulaire de versement */}
        <Card title="Enregistrer un versement" className="bg-boutiko-light border-boutiko">
          <form className="space-y-3">
            <Input label="Montant (FCFA)" type="number" placeholder="0" className="bg-white" />
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Mode de paiement</label>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko bg-white">
                <option>Espèces</option>
                <option>MTN MoMo</option>
                <option>Orange Money</option>
              </select>
            </div>
            <Button className="w-full flex items-center justify-center gap-2 mt-2">
              <Wallet size={18} /> Valider le versement
            </Button>
          </form>
        </Card>
      </div>

      {/* Historique */}
      <Card title="Historique des crédits">
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Vente #0127</p>
              <p className="text-sm text-gray-500">12 Déc. 2026</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-800">12 000 FCFA</p>
              <Badge variant="warning">À crédit</Badge>
            </div>
          </div>
          
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Vente #0110</p>
              <p className="text-sm text-gray-500">05 Déc. 2026</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-800">5 000 FCFA</p>
              <Badge variant="success">Soldé</Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}