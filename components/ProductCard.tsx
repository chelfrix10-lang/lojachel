import React from 'react';
import { Product } from '../types';
import { THEME_COLOR, HOVER_THEME_COLOR } from '../constants';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenModal }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col h-full"
    >
      <div className="bg-white p-4 flex items-center justify-center h-48">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-800 mb-1 truncate" title={product.name}>
          {product.name}
        </h3>
        <p className="text-gray-500 text-xs mb-2 line-clamp-2 flex-1">
          {product.description}
        </p>
        <div className="mt-auto">
          <div className="text-xl font-bold mb-1" style={{ color: THEME_COLOR }}>
            {formatCurrency(product.price)}
          </div>
          <div className="text-xs font-semibold text-green-600 mb-3 bg-green-50 inline-block px-2 py-0.5 rounded">
            {formatCurrency(product.cashback)} de cashback
          </div>
          <button 
            onClick={() => onOpenModal(product)}
            className="w-full text-white py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm active:scale-95"
            style={{ backgroundColor: THEME_COLOR }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = HOVER_THEME_COLOR)}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = THEME_COLOR)}
          >
            Ver Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};