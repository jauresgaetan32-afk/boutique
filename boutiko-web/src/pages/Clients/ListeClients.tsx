import { useState } from 'react'; // 1. Importer useState
import { Link } from 'react-router-dom';
import { Plus, Search, ChevronRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ClientForm from '../../components/shared/ClientForm'; // 2. Importer le formulaire

const clientsFictifs = [
  { id: 1, nom: 'Paul Essomba', telephone: '690 00 00 00', dette: 12000 },
  { id: 2, nom: 'Marie Ngo', telephone: '677 11 11 11', dette: 0 },
  { id: 3, nom: 'Client de passage', telephone: '-', dette: 0 },
];

export default function ListeClients() {
  // 3. Créer l'état pour ouvrir/fermer la modale
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Clients & Crédits</h2>
        
        {/* 4. Ajouter onClick sur le bouton */}
        <Button 
          variant="secondary" 
          className="flex items-center gap-2"
          onClick={() => setIsFormOpen(true)}
        >
          <Plus size={18} /> Nouveau client
        </Button>
      </div>

      <Card>
        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <Input placeholder="Rechercher un client..." className="pl-10" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="pb-3 font-medium">Nom du client</th>
                <th className="pb-3 font-medium">Téléphone</th>
                <th className="pb-3 font-medium text-right">Solde dû</th>
                <th className="pb-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {clientsFictifs.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="py-4 font-medium text-gray-800">{client.nom}</td>
                  <td className="py-4 text-sm text-gray-600">{client.telephone}</td>
                  <td className="py-4 text-right">
                    {client.dette > 0 ? (
                      <Badge variant="warning">{`${client.dette.toLocaleString('fr-FR')} FCFA`}</Badge>
                    ) : (
                      <Badge variant="success">Soldé</Badge>
                    )}
                  </td>
                  <td className="py-4 text-right">
                    <Link to={`/clients/${client.id}`} className="inline-flex items-center text-boutiko hover:underline text-sm font-medium">
                      Détails <ChevronRight size={16} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 5. Afficher la modale si l'état est à true */}
      {isFormOpen && (
        <ClientForm onClose={() => setIsFormOpen(false)} />
      )}
    </div>
  );
}