import { useState } from 'react';
import { Download, TrendingUp, DollarSign, Package } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { formatPrix } from '../utils/format';

// 1. Définition des types pour nos données
type Periode = 'semaine' | 'mois' | 'jour';

interface DonneesBilan {
  chiffreAffaires: number;
  benefice: number;
  produitsVendus: number;
  transactions: number;
  marge: number;
  evolution: string;
  graphique: number[];
  topProduits: { nom: string; quantite: number; revenu: number }[];
}

// 2. Simulation des données par période (à remplacer par l'API plus tard)
const donneesSimulees: Record<Periode, DonneesBilan> = {
  jour: {
    chiffreAffaires: 45500,
    benefice: 12300,
    produitsVendus: 28,
    transactions: 8,
    marge: 27,
    evolution: '+5% vs hier',
    graphique: [12, 25, 18, 40, 35, 55, 30], // Heures de la journée
    topProduits: [
      { nom: 'Huile Diamar 1L', quantite: 8, revenu: 12000 },
      { nom: 'Savon Kirk', quantite: 6, revenu: 3000 },
      { nom: 'Sucre 1kg', quantite: 4, revenu: 3200 },
    ],
  },
  semaine: {
    chiffreAffaires: 120000,
    benefice: 45500,
    produitsVendus: 142,
    transactions: 35,
    marge: 38,
    evolution: '+15% vs semaine dernière',
    graphique: [45, 60, 35, 80, 50, 90, 75], // Lundi à Dimanche
    topProduits: [
      { nom: 'Riz parfumé 5kg', quantite: 42, revenu: 189000 },
      { nom: 'Huile Diamar 1L', quantite: 38, revenu: 57000 },
      { nom: 'Savon Kirk', quantite: 30, revenu: 15000 },
    ],
  },
  mois: {
    chiffreAffaires: 520000,
    benefice: 198000,
    produitsVendus: 580,
    transactions: 142,
    marge: 38,
    evolution: '+8% vs mois dernier',
    graphique: [30, 45, 55, 40, 70, 85, 60, 75, 50, 90, 65, 80], // Semaines
    topProduits: [
      { nom: 'Riz parfumé 5kg', quantite: 180, revenu: 810000 },
      { nom: 'Huile Diamar 1L', quantite: 150, revenu: 225000 },
      { nom: 'Sucre 1kg', quantite: 120, revenu: 96000 },
    ],
  },
};

export default function Bilans() {
  // 3. État pour la période sélectionnée
  const [periode, setPeriode] = useState<Periode>('semaine');

  // 4. Récupération des données correspondantes
  const data = donneesSimulees[periode];
  
  // Calcul du maximum pour le graphique
  const maxGraphique = Math.max(...data.graphique);
  
  // Labels de l'axe X selon la période
  const labelsX = {
    jour: ['8h', '10h', '12h', '14h', '16h', '18h', '20h'],
    semaine: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    mois: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8', 'Sem 9', 'Sem 10', 'Sem 11', 'Sem 12'],
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec sélecteur de période */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Bilans</h2>
        <div className="flex items-center gap-3">
          <select 
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko text-sm font-medium bg-white cursor-pointer"
            value={periode}
            onChange={(e) => setPeriode(e.target.value as Periode)}
          >
            <option value="jour">Aujourd'hui</option>
            <option value="semaine">Cette semaine</option>
            <option value="mois">Ce mois</option>
          </select>
          <Button variant="outline" className="flex items-center gap-2 text-sm">
            <Download size={16} /> Exporter en PDF
          </Button>
        </div>
      </div>

      {/* Cartes de résumé (KPI) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Chiffre d'affaires">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-teal-50 text-boutiko rounded-lg"><DollarSign size={20} /></div>
            <p className="text-3xl font-bold text-gray-800">{formatPrix(data.chiffreAffaires)}</p>
          </div>
          <p className="text-sm text-success flex items-center gap-1">
            <TrendingUp size={14} /> {data.evolution}
          </p>
        </Card>

        <Card title="Bénéfice net">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 text-success rounded-lg"><TrendingUp size={20} /></div>
            <p className="text-3xl font-bold text-gray-800">{formatPrix(data.benefice)}</p>
          </div>
          <p className="text-sm text-gray-500">Marge de {data.marge}%</p>
        </Card>

        <Card title="Produits vendus">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-action rounded-lg"><Package size={20} /></div>
            <p className="text-3xl font-bold text-gray-800">
              {data.produitsVendus} <span className="text-lg font-normal text-gray-500">unités</span>
            </p>
          </div>
          <p className="text-sm text-gray-500">Sur {data.transactions} transactions</p>
        </Card>
      </div>

      {/* Section Graphique */}
      <Card title={`Évolution du chiffre d'affaires (${periode === 'jour' ? "Aujourd'hui" : periode === 'semaine' ? "Cette semaine" : "Ce mois"})`}>
        <div className="h-64 flex items-end justify-between gap-2 mt-6 px-2">
          {data.graphique.map((hauteur, index) => (
            <div key={index} className="flex flex-col items-center flex-1 gap-2 h-full justify-end group">
              <div 
                className="w-full max-w-[50px] bg-boutiko rounded-t-sm hover:bg-boutiko-dark transition-colors relative"
                style={{ height: `${(hauteur / maxGraphique) * 100}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {formatPrix(hauteur * 1000)}
                </div>
              </div>
              <span className="text-xs text-gray-400 font-medium">{labelsX[periode][index]}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Section : Top des produits les plus vendus */}
      <Card title="Produits les plus vendus">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="pb-3 font-medium">Produit</th>
                <th className="pb-3 font-medium text-center">Quantité vendue</th>
                <th className="pb-3 font-medium text-right">Revenu généré</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.topProduits.map((produit, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-800">{produit.nom}</td>
                  <td className="py-3 text-center text-gray-600">{produit.quantite}</td>
                  <td className="py-3 text-right font-bold text-gray-800">{formatPrix(produit.revenu)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}