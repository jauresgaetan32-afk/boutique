import { Download, TrendingUp, DollarSign, Package, Printer } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Bilans() {
  return (
    <div className="space-y-6">
      {/* En-tête avec sélecteur de période */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Bilans</h2>
        <div className="flex items-center gap-3">
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-boutiko text-sm font-medium bg-white">
            <option>Cette semaine</option>
            <option>Ce mois</option>
            <option>Aujourd'hui</option>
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
            <p className="text-3xl font-bold text-gray-800">120 000 F</p>
          </div>
          <p className="text-sm text-success flex items-center gap-1">
            <TrendingUp size={14} /> +15% vs semaine dernière
          </p>
        </Card>

        <Card title="Bénéfice net">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 text-success rounded-lg"><TrendingUp size={20} /></div>
            <p className="text-3xl font-bold text-gray-800">45 500 F</p>
          </div>
          <p className="text-sm text-gray-500">Marge de 38%</p>
        </Card>

        <Card title="Produits vendus">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-action rounded-lg"><Package size={20} /></div>
            <p className="text-3xl font-bold text-gray-800">142 <span className="text-lg font-normal text-gray-500">unités</span></p>
          </div>
          <p className="text-sm text-gray-500">Sur 35 transactions</p>
        </Card>
      </div>

      {/* Section Graphique (Simulation comme sur le Dashboard) */}
      <Card title="Évolution du chiffre d'affaires">
        <div className="h-64 flex items-end justify-between gap-4 mt-6 px-2">
          {[45, 60, 35, 80, 50, 90, 75].map((hauteur, index) => {
            const jours = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
            return (
              <div key={index} className="flex flex-col items-center flex-1 gap-2 h-full justify-end group">
                <div 
                  className="w-full max-w-[50px] bg-boutiko rounded-t-sm hover:bg-boutiko-dark transition-colors relative"
                  style={{ height: `${hauteur}%` }}
                >
                   <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {hauteur * 1000} F
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-medium">{jours[index]}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Section : Top 5 des produits les plus vendus */}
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
              <tr>
                <td className="py-3 font-medium text-gray-800">Riz parfumé 5kg</td>
                <td className="py-3 text-center text-gray-600">42</td>
                <td className="py-3 text-right font-bold text-gray-800">189 000 F</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-gray-800">Huile Diamar 1L</td>
                <td className="py-3 text-center text-gray-600">38</td>
                <td className="py-3 text-right font-bold text-gray-800">57 000 F</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-gray-800">Savon Kirk</td>
                <td className="py-3 text-center text-gray-600">30</td>
                <td className="py-3 text-right font-bold text-gray-800">15 000 F</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}