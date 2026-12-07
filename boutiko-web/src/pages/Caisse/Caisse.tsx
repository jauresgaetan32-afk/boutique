import { useState } from 'react';
import { Search, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

const produitsDisponibles = [
  { id: 1, nom: 'Huile Diamar 1L', prix_vente: 1500 },
  { id: 2, nom: 'Savon Kirk', prix_vente: 500 },
  { id: 3, nom: 'Sucre 1kg', prix_vente: 800 },
  { id: 4, nom: 'Riz parfumé 5kg', prix_vente: 4500 },
  { id: 5, nom: 'Lait en poudre Nido 400g', prix_vente: 3200 },
  { id: 6, nom: 'Café soluble Nescafé', prix_vente: 1200 },
  { id: 7, nom: 'Thé Lipton 25 sachets', prix_vente: 1500 },
  { id: 8, nom: 'Spaghetti Panzani', prix_vente: 450 },
  { id: 9, nom: 'Tomate concentrée 400g', prix_vente: 600 },
  { id: 10, nom: 'Cube Maggi', prix_vente: 100 },
  { id: 11, nom: 'Sel fin 1kg', prix_vente: 300 },
  { id: 12, nom: 'Farine de blé 1kg', prix_vente: 700 },
  { id: 13, nom: 'Coca-Cola 1.5L', prix_vente: 1200 },
  { id: 14, nom: 'Eau minérale Tangui 1.5L', prix_vente: 500 },
  { id: 15, nom: 'Bière Castel 65cl', prix_vente: 1000 },
  { id: 16, nom: 'Savon liquide Sunlight', prix_vente: 800 },
  { id: 17, nom: 'Dentifrice Signal', prix_vente: 900 },
  { id: 18, nom: 'Papier hygiénique (4 rouleaux)', prix_vente: 1000 },
  { id: 19, nom: 'Détergent Omo 500g', prix_vente: 1500 },
  { id: 20, nom: 'Sachet plastique noir (paquet)', prix_vente: 500 },
  { id: 21, nom: 'Pile électrique AA', prix_vente: 400 },
  { id: 22, nom: 'Allumettes (boîte)', prix_vente: 50 },
  { id: 23, nom: 'Chocolat Choco Prince', prix_vente: 300 },
  { id: 24, nom: 'Biscuits relax', prix_vente: 200 },
  { id: 25, nom: 'Miel 500ml', prix_vente: 2500 },
];

export default function Caisse() {
  const [panier, setPanier] = useState<{ produit: any, quantite: number }[]>([]);
  const [montantPaye, setMontantPaye] = useState<number>(0);
  
  // 1. NOUVEL ÉTAT pour la recherche
  const [recherche, setRecherche] = useState("");

  // 2. NOUVELLE LOGIQUE : Filtrer les produits
  const produitsFiltres = produitsDisponibles.filter((produit) =>
    produit.nom.toLowerCase().includes(recherche.toLowerCase())
  );
  
  const total = panier.reduce((t, l) => t + Number(l.produit.prix_vente) * l.quantite, 0);
  const reste = Math.max(total - montantPaye, 0);

  const ajouter = (produit: any) => {
    setPanier((p) => {
      const ligne = p.find((l) => l.produit.id === produit.id);
      if (!ligne) return [...p, { produit, quantite: 1 }];
      return p.map((l) => l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l);
    });
  };

  const modifierQuantite = (id: number, delta: number) => {
    setPanier((p) => p.map(l => {
      if (l.produit.id === id) {
        const nouvelleQte = Math.max(1, l.quantite + delta);
        return { ...l, quantite: nouvelleQte };
      }
      return l;
    }));
  };

  const setQuantiteManuelle = (id: number, valeur: string) => {
    const nouvelleQte = parseInt(valeur, 10);
    setPanier((p) => p.map(l => {
      if (l.produit.id === id) {
        return { ...l, quantite: isNaN(nouvelleQte) || nouvelleQte < 1 ? 1 : nouvelleQte };
      }
      return l;
    }));
  };

  const retirer = (id: number) => {
    setPanier((p) => p.filter(l => l.produit.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">      
      {/* Colonne 1 : Liste des produits */}
      <Card className="lg:col-span-2 flex flex-col h-full overflow-hidden">
        <div className="mb-4 relative">
          {/* 3. AJOUT DE L'ICÔNE DE RECHERCHE */}
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <Input 
            placeholder="Rechercher un produit..." 
            className="pl-10" 
            // 4. CONNEXION DE L'INPUT À L'ÉTAT
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          {/* 5. UTILISATION DE LA LISTE FILTRÉE */}
          {produitsFiltres.length === 0 ? (
            <p className="text-center text-gray-400 mt-4">Aucun produit trouvé.</p>
          ) : (
            produitsFiltres.map((produit) => (
              <div 
                key={produit.id} 
                onClick={() => ajouter(produit)}
                className="flex justify-between items-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-boutiko-light transition-colors border border-transparent hover:border-boutiko"
              >
                <span className="font-medium text-gray-800">{produit.nom}</span>
                <span className="font-bold text-boutiko">{produit.prix_vente} FCFA</span>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Colonne 2 : Panier et Paiement (Inchangé) */}
      <Card className="flex flex-col h-full">
        <h3 className="font-bold text-lg text-gray-800 mb-4 border-b pb-2">Panier</h3>
        
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
          {panier.length === 0 ? (
            <p className="text-center text-gray-400 mt-10">Le panier est vide</p>
          ) : (
            panier.map((ligne) => (
              <div key={ligne.produit.id} className="flex flex-col bg-gray-50 p-3 rounded-lg gap-2">
                <div className="flex justify-between items-start">
                  <span className="font-medium text-sm text-gray-800">{ligne.produit.nom}</span>
                  <button onClick={() => retirer(ligne.produit.id)} className="text-gray-400 hover:text-danger">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1 bg-white rounded border border-gray-200 overflow-hidden">
                    <button onClick={() => modifierQuantite(ligne.produit.id, -1)} className="p-1.5 hover:bg-gray-100 text-gray-600">
                      <Minus size={14} />
                    </button>
                    
                    <input 
                      type="number"
                      min="1"
                      value={ligne.quantite}
                      onChange={(e) => setQuantiteManuelle(ligne.produit.id, e.target.value)}
                      className="w-12 text-center text-sm font-bold border-none focus:outline-none focus:ring-1 focus:ring-boutiko p-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    
                    <button onClick={() => modifierQuantite(ligne.produit.id, 1)} className="p-1.5 hover:bg-gray-100 text-gray-600">
                      <Plus size={14} />
                    </button>
                  </div>

                  <span className="font-bold text-sm">{(ligne.produit.prix_vente * ligne.quantite).toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t pt-4 space-y-3">
          <div className="flex justify-between text-lg font-bold text-gray-800">
            <span>Total</span>
            <span>{total.toLocaleString('fr-FR')} FCFA</span>
          </div>
          
          <Input 
            label="Montant payé (FCFA)" 
            type="number" 
            placeholder="0"
            value={montantPaye || ''}
            onChange={(e) => setMontantPaye(Number(e.target.value))}
          />
          
          {reste > 0 && (
            <div className="flex justify-between text-danger font-medium">
              <span>Reste à payer</span>
              <span>{reste.toLocaleString('fr-FR')} FCFA</span>
            </div>
          )}

          <Button className="w-full py-3 text-lg flex items-center justify-center gap-2 mt-2">
            <CheckCircle2 size={20} /> Valider la vente
          </Button>
        </div>
      </Card>
    </div>
  );
}