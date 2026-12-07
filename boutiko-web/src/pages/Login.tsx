import type { FormEvent } from 'react';
import { Store, Lock, User } from 'lucide-react'; // Icônes pour égayer le formulaire
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Login() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // La logique de connexion viendra ici plus tard
    console.log("Tentative de connexion");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      
      {/* --- Côté Gauche : Branding (Visible sur grand écran) --- */}
      <div className="hidden lg:flex lg:w-1/2 bg-boutiko flex-col justify-center items-center p-12 text-white relative overflow-hidden">
        {/* Cercles décoratifs en arrière-plan */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 text-center">
          <div className="bg-white p-4 rounded-2xl inline-block mb-6 shadow-lg">
            <Store size={48} className="text-boutiko" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Boutiko</h1>
          <p className="text-xl text-teal-100 mb-8 max-w-md mx-auto">
            Gérez votre boutique, simplement.
          </p>
          <div className="h-1 w-20 bg-action mx-auto rounded-full"></div>
        </div>
      </div>

      {/* --- Côté Droit : Formulaire de connexion --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          
          {/* Logo mobile (visible uniquement sur petit écran) */}
          <div className="lg:hidden text-center mb-10">
            <div className="bg-boutiko p-3 rounded-xl inline-block mb-4">
               <Store size={32} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-boutiko">Boutiko</h1>
            <p className="text-gray-500 mt-2">Gérez votre boutique, simplement.</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Bienvenue</h2>
            <p className="text-gray-500 mt-1">Connectez-vous pour accéder à votre espace.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Champ Identifiant avec icône */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <User size={20} />
              </div>
              <Input 
                label="Identifiant" 
                type="text" 
                placeholder="Votre identifiant" 
                className="pl-10" // Padding pour laisser la place à l'icône
                required
              />
            </div>

            {/* Champ Mot de passe avec icône */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Lock size={20} />
              </div>
              <Input 
                label="Mot de passe" 
                type="password" 
                placeholder="••••••••" 
                className="pl-10"
                required
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <label className="flex items-center text-sm text-gray-600">
                <input type="checkbox" className="mr-2 rounded border-gray-300 text-boutiko focus:ring-boutiko" />
                Se souvenir de moi
              </label>
              <a href="#" className="text-sm font-medium text-boutiko hover:text-boutiko-dark">
                Mot de passe oublié ?
              </a>
            </div>

            <Button type="submit" className="w-full mt-6 py-3 text-lg shadow-md hover:shadow-lg">
              Se connecter
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Pas encore de compte ? <span className="text-boutiko font-medium cursor-pointer hover:underline">Contactez l'administrateur</span>
          </p>
        </div>
      </div>
    </div>
  );
}