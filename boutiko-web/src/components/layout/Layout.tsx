import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  return (
    // 1. h-screen : prend toute la hauteur de l'écran
    // 2. overflow-hidden : empêche le défilement de la page globale
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      
      {/* 3. flex-1 et flex-col : permet à cette zone de prendre l'espace restant */}
      <div className="flex-1 flex flex-col h-full">
        <Header />
        
        {/* 4. overflow-y-auto : SEUL cet élément défile 
            5. p-8 : garde le padding autour du contenu */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}