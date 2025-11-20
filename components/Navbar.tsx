import React from 'react';
import { Menu } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-end items-center relative min-h-[60px]">
        
        {/* Logotipo - Centralizado Absolutamente */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <img 
            src="https://i.postimg.cc/fbWMhYTr/LOGO-CHEL.png" 
            alt="Logo Chel" 
            className="h-8 w-auto" 
          />
        </div>

        {/* Links de Navegação (Desktop) */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base font-medium">Início</a>
          <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base font-medium">Produtos</a>
          <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base font-medium">Contato</a>
        </div>

        {/* Menu Hamburger (Mobile) */}
        <button className="md:hidden text-gray-600 hover:text-gray-800">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};