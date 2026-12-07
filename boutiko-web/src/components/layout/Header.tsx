export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Tableau de bord</h2>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-500">Boutique Le Bon Prix</span>
        <div className="w-8 h-8 rounded-full bg-boutiko text-white flex items-center justify-center font-bold text-sm">
          AM
        </div>
      </div>
    </header>
  );
}