import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout
import Layout from './components/layout/Layout';
// import RouteProtegee from './components/shared/RouteProtegee'; // ⬅️ On le met en commentaire pour l'instant

// Pages publiques
import Login from './pages/Login';

// Pages protégées
import Dashboard from './pages/Dashboard';
import Bilans from './pages/Bilans';
import Parametres from './pages/Parametres';
import ListeProduits from './pages/Produits/ListeProduits';
import ProduitForm from './pages/Produits/ProduitForm';
import EntreeStock from './pages/Stock/EntreeStock';
import Alertes from './pages/Stock/Alertes';
import Recu from './pages/Caisse/Recu';
import Caisse from './pages/Caisse/Caisse';
import ClientDetail from './pages/Clients/ClientDetail';
import ListeClients from './pages/Clients/ListeClients';
import ListeFournisseurs from './pages/Fournisseur/ListeFournisseurs';
import ModifierProduit from './pages/Produits/ModifierProduit';

// Pages temporaires (à remplacer par vos vrais composants plus tard)

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Route publique (hors du Layout) */}
        <Route path="/connexion" element={<Login />} />

        {/* 2. Routes avec le Layout (Accessibles pour l'instant) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          
          {/* Produits */}
          <Route path="/produits" element={<ListeProduits />} />
          <Route path="/produits/nouveau" element={<ProduitForm />} />
          <Route path="/produits/:id/modifier" element={<ModifierProduit produit={{
            id: 0,
            nom: '',
            reference: '',
            categorie: '',
            prix_achat: 0,
            prix_vente: 0,
            seuil_alerte: 0,
            quantite_stock: undefined
          }} onClose={function (): void {
            throw new Error('Function not implemented.');
          } } />} />
          
          {/* Fournisseurs */}
          <Route path="/fournisseurs" element={<ListeFournisseurs />} />
          {/* Stock */}
          <Route path="/stock/entree" element={<EntreeStock />} />
          <Route path="/stock/alertes" element={<Alertes />} />
          
          {/* Caisse et Ventes */}
          <Route path="/caisse" element={<Caisse />} />
          <Route path="/ventes/:id/recu" element={<Recu />} />
          
          {/* Clients */}
          <Route path="/clients" element={<ListeClients />} />
          <Route path="/clients/:id" element={<ClientDetail />} />
          
          {/* Bilans et Paramètres */}
          <Route path="/bilans" element={<Bilans />} />
          <Route path="/parametres" element={<Parametres />} />
        </Route>

        {/* 3. Route de secours (404) */}
        <Route path="*" element={<div className="p-8 text-center text-danger font-bold">Page introuvable (404)</div>} />
      </Routes>
    </BrowserRouter>
  );
}