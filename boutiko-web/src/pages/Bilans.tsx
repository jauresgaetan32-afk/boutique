import { useState } from 'react';
import { Download, TrendingUp, DollarSign, Package } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { formatPrix } from '../utils/format';

// 1. Ajout de 'annee' au type Periode
type Periode = 'jour' | 'semaine' | 'mois' | 'annee';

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

// 2. Ajout des données pour l'année
const donneesSimulees: Record<Periode, DonneesBilan> = {
  jour: {
    chiffreAffaires: 45500,
    benefice: 12300,
    produitsVendus: 28,
    transactions: 8,
    marge: 27,
    evolution: '+5% vs hier',
    graphique: [12, 25, 18, 40, 35, 55, 30],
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
    graphique: [45, 60, 35, 80, 50, 90, 75],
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
    graphique: [30, 45, 55, 40, 70, 85, 60, 75, 50, 90, 65, 80],
    topProduits: [
      { nom: 'Riz parfumé 5kg', quantite: 180, revenu: 810000 },
      { nom: 'Huile Diamar 1L', quantite: 150, revenu: 225000 },
      { nom: 'Sucre 1kg', quantite: 120, revenu: 96000 },
    ],
  },
  // 3. NOUVELLES DONNÉES POUR L'ANNÉE
  annee: {
    chiffreAffaires: 6250000,
    benefice: 2350000,
    produitsVendus: 6850,
    transactions: 1680,
    marge: 37,
    evolution: '+22% vs année dernière',
    // Chiffre d'affaires par mois (Janvier à Décembre)
    graphique: [420000, 450000, 510000, 480000, 550000, 600000, 520000, 580000, 610000, 590000, 640000, 700000],
    topProduits: [
      { nom: 'Riz parfumé 5kg', quantite: 2150, revenu: 9675000 },
      { nom: 'Huile Diamar 1L', quantite: 1800, revenu: 2700000 },
      { nom: 'Savon Kirk', quantite: 1450, revenu: 725000 },
    ],
  },
};

export default function Bilans() {
  const [periode, setPeriode] = useState<Periode>('semaine');
  const data = donneesSimulees[periode];
  const maxGraphique = Math.max(...data.graphique);

  // 4. Ajout des labels pour l'année
  const labelsX = {
    jour: ['8h', '10h', '12h', '14h', '16h', '18h', '20h'],
    semaine: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
    mois: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'],
    annee: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
  };

  // Titre dynamique du graphique
  const titreGraphique = {
    jour: "Aujourd'hui",
    semaine: "Cette semaine",
    mois: "Ce mois",
    annee: "Cette année",
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <h2 className="text-2xl font-bold text-gray-800">Bilans</h2>
        <div className="flex items-center gap-3">
          <select 
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko text-sm font-medium bg-white cursor-pointer shadow-sm"
            value={periode}
            onChange={(e) => setPeriode(e.target.value as Periode)}
          >
            <option value="jour">Aujourd'hui</option>
            <option value="semaine">Cette semaine</option>
            <option value="mois">Ce mois</option>
            <option value="annee">Cette année</option> {/* 5. Nouvelle option */}
          </select>
          <Button variant="outline" className="flex items-center gap-2 text-sm shadow-sm bg-white">
            <Download size={16} /> Exporter en PDF
          </Button>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-gray-100 shadow-sm">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={16} className="text-boutiko" />
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Chiffre d'affaires</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{formatPrix(data.chiffreAffaires)}</p>
            <p className="text-xs text-success flex items-center gap-1 mt-2 font-medium">
              <TrendingUp size={12} /> {data.evolution}
            </p>
          </div>
        </Card>

        <Card className="border border-gray-100 shadow-sm">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-success" />
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Bénéfice net</p>
            </div>
            <p className="text-3xl font-bold text-success">{formatPrix(data.benefice)}</p>
            <p className="text-xs text-gray-400 mt-2 font-medium">Marge de {data.marge}%</p>
          </div>
        </Card>

        <Card className="border border-gray-100 shadow-sm">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Package size={16} className="text-action" />
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Produits vendus</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {data.produitsVendus} <span className="text-base font-normal text-gray-400">unités</span>
            </p>
            <p className="text-xs text-gray-400 mt-2 font-medium">Sur {data.transactions} transactions</p>
          </div>
        </Card>
      </div>

      {/* Graphique */}
      <Card className="border border-gray-100 shadow-sm" title={`Évolution du chiffre d'affaires (${titreGraphique[periode]})`}>
        <div className="h-64 flex items-end justify-between gap-1 mt-8 relative">
          <div className="absolute bottom-6 left-0 right-0 border-b border-gray-100"></div>

          {data.graphique.map((hauteur, index) => (
            <div key={index} className="flex flex-col items-center flex-1 gap-3 h-full justify-end group z-10">
              <div 
                className="w-full max-w-[32px] bg-boutiko rounded-t-sm hover:bg-boutiko-dark transition-all relative"
                style={{ height: `${(hauteur / maxGraphique) * 90}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 shadow-md">
                  {formatPrix(hauteur)}
                </div>
              </div>
              <span className="text-xs text-gray-400 font-medium">{labelsX[periode][index]}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Top Produits */}
      <Card className="border border-gray-100 shadow-sm" title="Produits les plus vendus">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-xs text-gray-400 uppercase tracking-wider">
                <th className="pb-4 font-semibold">Produit</th>
                <th className="pb-4 font-semibold text-center">Quantité vendue</th>
                <th className="pb-4 font-semibold text-right">Revenu généré</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.topProduits.map((produit, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium text-gray-800">{produit.nom}</td>
                  <td className="py-4 text-center text-gray-600 font-medium">{produit.quantite}</td>
                  <td className="py-4 text-right font-bold text-gray-900">{formatPrix(produit.revenu)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}