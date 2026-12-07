import { useState } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import FournisseurForm from '../../components/shared/FournisseurForm';

const fournisseursFictifs = [
  { id: 1, nom: 'Grossiste Douala', telephone: '699 11 22 33', adresse: 'Douala' },
  { id: 2, nom: 'Ets La Foi', telephone: '677 44 55 66', adresse: 'Yaoundé' },
  { id: 3, nom: 'Import Afrique', telephone: '-', adresse: 'Douala' },
];

export default function ListeFournisseurs() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Fournisseurs</h2>
        <Button 
          variant="secondary" 
          className="flex items-center gap-2"
          onClick={() => setIsFormOpen(true)}
        >
          <Plus size={18} /> Nouveau fournisseur
        </Button>
      </div>

      <Card>
        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <Input placeholder="Rechercher un fournisseur..." className="pl-10" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="pb-3 font-medium">Nom</th>
                <th className="pb-3 font-medium">Téléphone</th>
                <th className="pb-3 font-medium">Adresse</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {fournisseursFictifs.map((fournisseur) => (
                <tr key={fournisseur.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium text-gray-800">{fournisseur.nom}</td>
                  <td className="py-4 text-sm text-gray-600">{fournisseur.telephone}</td>
                  <td className="py-4 text-sm text-gray-600">{fournisseur.adresse}</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-boutiko transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-danger transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {isFormOpen && (
        <FournisseurForm onClose={() => setIsFormOpen(false)} />
      )}
    </div>
  );
}