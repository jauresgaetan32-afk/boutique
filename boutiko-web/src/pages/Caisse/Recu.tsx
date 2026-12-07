import { Link } from 'react-router-dom';
import { CheckCircle, Printer, Share2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

export default function Recu() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-success rounded-full mb-2">
          <CheckCircle size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Vente validée !</h2>
        <p className="text-gray-500">La vente a été enregistrée avec succès.</p>
      </div>

      <Card className="border border-gray-200 shadow-lg">
        <div className="text-center border-b pb-4 mb-4">
          <h3 className="font-bold text-lg">Boutique Le Bon Prix</h3>
          <p className="text-sm text-gray-500">Reçu #0128</p>
          <p className="text-xs text-gray-400">12 Décembre 2026 à 14:32</p>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Huile Diamar 1L x 2</span>
            <span className="font-medium">3 000 FCFA</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Savon Kirk x 1</span>
            <span className="font-medium">500 FCFA</span>
          </div>
        </div>

        <div className="border-t pt-4 space-y-1 text-sm">
          <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span>3 500 FCFA</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Payé (Espèces)</span>
            <span>3 500 FCFA</span>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-gray-400">
          Merci de votre visite !
        </div>
      </Card>

      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 flex items-center justify-center gap-2">
            <Printer size={18} /> Imprimer
          </Button>
          <Button variant="outline" className="flex-1 flex items-center justify-center gap-2">
            <Share2 size={18} /> WhatsApp
          </Button>
        </div>
        <Link to="/caisse">
          <Button className="w-full">Nouvelle vente</Button>
        </Link>
      </div>
    </div>
  );
}