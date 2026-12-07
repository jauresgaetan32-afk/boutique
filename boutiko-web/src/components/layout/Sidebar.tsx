import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Settings, LogOut, Truck } from 'lucide-react';

const menuItems = [
  { path: '/', label: 'Tableau de bord', icon: LayoutDashboard },
  { path: '/produits', label: 'Produits', icon: Package },
    { path: '/fournisseurs', label: 'Fournisseurs', icon: Truck }, // <-- Nouvel élément
  { path: '/caisse', label: 'Caisse', icon: ShoppingCart },
  { path: '/clients', label: 'Clients', icon: Users },
  { path: '/bilans', label: 'Bilans', icon: BarChart3 },
  { path: '/parametres', label: 'Paramètres', icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-boutiko-dark text-white min-h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Boutiko</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-boutiko text-white' : 'text-teal-100 hover:bg-boutiko/50'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-boutiko/50">
        <button className="flex items-center gap-3 px-4 py-3 text-teal-100 hover:text-white w-full">
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}