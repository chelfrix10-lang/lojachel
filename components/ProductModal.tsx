import React, { useState, useEffect } from 'react';
import { X, ExternalLink, Loader2 } from 'lucide-react';
import { Product } from '../types';
import { THEME_COLOR, HOVER_THEME_COLOR } from '../constants';
import { supabase } from '../supabaseClient';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const [pixKey, setPixKey] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle animation states for smooth open/close
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Small timeout to allow render before opacity transition
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      // Delay clearing data until animation finishes, but if opening, clear immediately
      const timer = setTimeout(() => {
        setPixKey('');
        setWhatsapp('');
        setIsSubmitting(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isVisible || !product) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); 
    let formattedValue = '';

    if (value.length > 11) value = value.substring(0, 11);

    if (value.length > 0) formattedValue = '(' + value.substring(0, 2);
    if (value.length > 2) formattedValue += ') ' + value.substring(2, 7);
    if (value.length > 7) formattedValue += '-' + value.substring(7, 11);

    setWhatsapp(formattedValue);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    
    try {
      // Tenta salvar no Supabase
      const { error } = await supabase
        .from('leads')
        .insert([
          { 
            product_name: product.name, 
            pix_key: pixKey, 
            whatsapp: whatsapp 
          }
        ]);

      if (error) {
        console.error('Erro ao salvar dados:', error);
        // Opcional: Alertar o usuário ou apenas seguir com o fluxo para não travar a venda
      } else {
        console.log('Dados salvos com sucesso!');
      }

    } catch (err) {
      console.error('Erro inesperado:', err);
    }

    // Redirecionamento e fechamento (Acontece mesmo se der erro no banco para não perder a venda)
    if (product.link && product.link !== '#') {
      window.open(product.link, '_blank');
    } else {
      alert('Link do produto não disponível no momento.');
    }
    
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-75 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div 
        className={`bg-white rounded-xl shadow-2xl w-full max-w-sm sm:max-w-lg mx-auto relative transform transition-transform duration-300 flex flex-col max-h-[90vh] overflow-y-auto ${isAnimating ? 'scale-100' : 'scale-95'}`}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10 p-2 bg-gray-100 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-6 pt-10 sm:p-8">
          <div className="flex justify-center mb-6 bg-white rounded-lg border border-gray-100 p-2">
             <img 
              src={product.modalImageUrl || product.imageUrl} 
              alt={product.name} 
              className="h-40 sm:h-56 object-contain"
            />
          </div>
          
          <h3 className="text-2xl font-extrabold text-gray-900 mb-2 leading-tight">
            {product.name}
          </h3>
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {product.description}
          </p>
          
          <div className="flex flex-wrap justify-between items-center border-t border-b border-gray-100 py-4 mb-6 gap-3">
            <span 
              className="text-3xl font-bold" 
              style={{ color: THEME_COLOR }}
            >
              {formatCurrency(product.price)}
            </span>
            <span className="text-sm font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full">
              {formatCurrency(product.cashback)} de cashback
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-gray-700 font-medium text-center">
              Para garantir seu cashback, preencha os dados abaixo:
            </p>
            
            <div>
              <label htmlFor="clientPix" className="block text-sm font-semibold text-gray-700 mb-1">
                Sua Chave Pix
              </label>
              <input 
                type="text" 
                id="clientPix" 
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                required 
                className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder-gray-400" 
                placeholder="CPF, celular ou e-mail"
              />
            </div>
            
            <div>
              <label htmlFor="clientWhatsapp" className="block text-sm font-semibold text-gray-700 mb-1">
                WhatsApp (com DDD)
              </label>
              <input 
                type="tel" 
                id="clientWhatsapp" 
                value={whatsapp}
                onChange={handleWhatsappChange}
                required 
                className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder-gray-400" 
                placeholder="(XX) XXXXX-XXXX" 
                maxLength={15}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full text-white py-3 rounded-lg font-bold text-lg transition-transform duration-100 active:scale-98 shadow-md flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ backgroundColor: THEME_COLOR }}
              onMouseOver={(e) => !isSubmitting && (e.currentTarget.style.backgroundColor = HOVER_THEME_COLOR)}
              onMouseOut={(e) => !isSubmitting && (e.currentTarget.style.backgroundColor = THEME_COLOR)}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Processando...</span>
                </>
              ) : (
                <>
                  <span>Confirmar e Acessar Oferta</span>
                  <ExternalLink size={18} />
                </>
              )}
            </button>
          </form>

          <button 
            onClick={onClose} 
            disabled={isSubmitting}
            className="w-full bg-gray-100 text-gray-600 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-300 mt-3 text-sm"
          >
            Voltar aos Produtos
          </button>
        </div>
      </div>
    </div>
  );
};