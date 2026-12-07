import { useState } from 'react';
import { Users, Shield, Save, Plus, Download, Settings } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import VendeurForm from '../components/shared/VendeurForm'; // 1. Importer le formulaire

export default function Parametres() {
  // 2. État pour la modale vendeur
  const [isVendeurFormOpen, setIsVendeurFormOpen] = useState(false);

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Paramètres</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1 : Infos de la boutique */}
        <Card title="Informations de la boutique" className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom de la boutique" defaultValue="Boutique Le Bon Prix" />
            <Input label="Numéro de téléphone" defaultValue="+237 690 00 00 00" />
            <Input label="Adresse" defaultValue="Marché Central, Yaoundé" className="md:col-span-2" />
          </div>
          <div className="mt-4 flex justify-end">
            <Button className="flex items-center gap-2">
              <Save size={18} /> Enregistrer
            </Button>
          </div>
        </Card>

        {/* Section 2 : Seuil d'alerte par défaut */}
        <Card title="Stock & Alertes">
          <div className="space-y-4">
            <p className="text-sm text-gray-500">Définissez le seuil d'alerte par défaut pour les nouveaux produits.</p>
            <Input label="Seuil d'alerte par défaut" type="number" defaultValue="5" />
            <Button variant="outline" className="w-full flex items-center justify-center gap-2">
              <Settings size={18} /> Mettre à jour
            </Button>
          </div>
        </Card>

        {/* Section 3 : Sauvegarde */}
        <Card title="Sauvegarde des données">
          <div className="space-y-4">
            <p className="text-sm text-gray-500">Téléchargez une copie de vos données pour ne rien perdre.</p>
            <Button variant="outline" className="w-full flex items-center justify-center gap-2">
              <Download size={18} /> Exporter la base de données
            </Button>
          </div>
        </Card>

        {/* Section 4 : Gestion des utilisateurs */}
        <Card title="Gestion des utilisateurs" className="md:col-span-2">
          <div className="mb-4 flex justify-between items-center">
            <p className="text-sm text-gray-500">Gérez les accès de vos vendeurs.</p>
            {/* 3. Le bouton ouvre la modale */}
            <Button 
              variant="outline" 
              className="flex items-center gap-2 text-sm py-1.5"
              onClick={() => setIsVendeurFormOpen(true)}
            >
              <Plus size={16} /> Ajouter un vendeur
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-sm text-gray-500">
                  <th className="pb-3 font-medium">Nom</th>
                  <th className="pb-3 font-medium">Rôle</th>
                  <th className="pb-3 font-medium">Statut</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-3 font-medium">Alma</td>
                  <td className="py-3"><Badge variant="info">Propriétaire</Badge></td>
                  <td className="py-3"><Badge variant="success">Actif</Badge></td>
                  <td className="py-3 text-right text-sm text-gray-400">-</td>
                </tr>
                <tr>
                  <td className="py-3 font-medium">Jean</td>
                  <td className="py-3"><Badge variant="warning">Vendeur</Badge></td>
                  <td className="py-3"><Badge variant="success">Actif</Badge></td>
                  <td className="py-3 text-right">
                    <button className="text-danger hover:underline text-sm font-medium">Désactiver</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* 4. Affichage conditionnel de la modale */}
      {isVendeurFormOpen && (
        <VendeurForm onClose={() => setIsVendeurFormOpen(false)} />
      )}
    </div>
  );
}