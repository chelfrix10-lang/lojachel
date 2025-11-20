import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm text-gray-300">&copy; {new Date().getFullYear()} Chel - Afiliados. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};