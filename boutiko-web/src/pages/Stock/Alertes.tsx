import { AlertTriangle, ShoppingCart } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const alertesFictives = [
  { id: 1, nom: 'Huile Diamar 1L', stock: 3, seuil: 5 },
  { id: 2, nom: 'Savon Kirk', stock: 2, seuil: 10 },
  { id: 3, nom: 'Sucre 1kg', stock: 0, seuil: 10 },
];

export default function Alertes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-red-100 rounded-lg text-danger">
          <AlertTriangle size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Alertes de stock</h2>
      </div>

      <Card>
        <div className="space-y-4">
          {alertesFictives.map((alerte) => (
            <div key={alerte.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-red-50 rounded-lg border border-red-100 gap-4">
              <div>
                <p className="font-medium text-gray-800">{alerte.nom}</p>
                <p className="text-sm text-gray-500">
                  Il ne reste que <span className="font-bold text-danger">{alerte.stock}</span> unités (Seuil : {alerte.seuil})
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="danger">Rupture imminente</Badge>
                <Button variant="outline" className="text-sm px-3 py-1.5 flex items-center gap-1 border-danger text-danger hover:bg-red-50">
                  <ShoppingCart size={14} /> Réapprovisionner
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}