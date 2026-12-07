import { ArrowUpRight, ArrowDownRight, AlertCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { formatPrix } from '../utils/format';

// Données simulées pour correspondre à la maquette
const stats = {
  ventesJour: 45500,
  beneficeJour: 12300,
  stockFaible: 4,
  creditsEnCours: 87000,
};

const ventesSemaine = [
  { jour: 'L', montant: 35000 },
  { jour: 'M', montant: 42000 },
  { jour: 'M', montant: 28000 },
  { jour: 'J', montant: 75000 },
  { jour: 'V', montant: 38000 },
  { jour: 'S', montant: 65000 }, // Le pic en orange
  { jour: 'D', montant: 30000 },
];

const produitsAlerte = [
  { nom: 'Huile Diamar 1 L', reste: 3, variant: 'danger' as const },
  { nom: 'Savon Kirk', reste: 2, variant: 'danger' as const },
  { nom: 'Sel fin 500 g', reste: 1, variant: 'danger' as const },
  { nom: 'Tomate concentrée', reste: 4, variant: 'warning' as const },
];

const dernieresVentes = [
  { numero: '#0128', heure: '14:32', client: 'Client de passage', type: 'Comptant', montant: 3500, variant: 'success' as const },
  { numero: '#0127', heure: '13:58', client: 'Paul Essomba', type: 'À crédit', montant: 12000, variant: 'warning' as const },
  { numero: '#0126', heure: '13:10', client: 'Client de passage', type: 'Comptant', montant: 1800, variant: 'success' as const },
];

export default function Dashboard() {
  // Calcul du montant maximum pour rendre les barres proportionnelles
  const maxMontant = Math.max(...ventesSemaine.map(v => v.montant));

  return (
    <div className="space-y-6">
      {/* 1. Cartes de statistiques (Haut de la maquette) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <p className="text-sm text-gray-500 mb-1">Ventes du jour</p>
          <p className="text-2xl font-bold text-gray-800">{formatPrix(stats.ventesJour)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500 mb-1">Bénéfice du jour</p>
          <p className="text-2xl font-bold text-success">{formatPrix(stats.beneficeJour)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500 mb-1">Stock faible</p>
          <p className="text-2xl font-bold text-danger">{stats.stockFaible} produits</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500 mb-1">Crédits en cours</p>
          <p className="text-2xl font-bold text-action">{formatPrix(stats.creditsEnCours)}</p>
        </Card>
      </div>

      {/* 2. Graphique et Alertes (Milieu de la maquette) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Graphique (2/3 de la largeur) */}
        <Card className="lg:col-span-2" title="Ventes des 7 derniers jours">
          <div className="h-64 flex items-end justify-between gap-4 mt-6">
            {ventesSemaine.map((vente, index) => (
              // Ajout de h-full et justify-end pour que les barres aient une référence de hauteur
              <div key={index} className="flex flex-col items-center flex-1 gap-2 h-full justify-end group">
                <div 
                  className={`w-full max-w-[40px] rounded-t-md transition-all ${
                    index === 5 ? 'bg-action' : 'bg-boutiko hover:bg-boutiko-dark'
                  }`}
                  // Calcul dynamique avec le maxMontant
                  style={{ height: `${(vente.montant / maxMontant) * 100}%` }}
                ></div>
                <span className="text-xs text-gray-500 font-medium">{vente.jour}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Alertes (1/3 de la largeur) */}
        <Card title="Produits en alerte" className="flex flex-col">
          <div className="space-y-4 flex-1">
            {produitsAlerte.map((produit, index) => (
              <div key={index} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0">
                <span className="text-sm font-medium text-gray-700">{produit.nom}</span>
                <Badge variant={produit.variant}>{`Reste ${produit.reste}`}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 3. Dernières ventes (Bas de la maquette) */}
      <Card title="Dernières ventes">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase tracking-wider">
                <th className="pb-3 font-medium">N°</th>
                <th className="pb-3 font-medium">Heure</th>
                <th className="pb-3 font-medium">Client</th>
                <th className="pb-3 font-medium">Statut</th>
                <th className="pb-3 font-medium text-right">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {dernieresVentes.map((vente) => (
                <tr key={vente.numero} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 font-medium text-gray-800">{vente.numero}</td>
                  <td className="py-3 text-sm text-gray-500">{vente.heure}</td>
                  <td className="py-3 text-sm text-gray-600">{vente.client}</td>
                  <td className="py-3">
                    <Badge variant={vente.variant}>{vente.type}</Badge>
                  </td>
                  <td className="py-3 text-right font-bold text-gray-800">
                    {formatPrix(vente.montant)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}