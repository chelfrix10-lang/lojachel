export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  cashback: number;
  imageUrl: string;
  modalImageUrl?: string; // URL opcional para imagem específica do modal
  link: string;
}

export interface UserInfo {
  pixKey: string;
  whatsapp: string;
}