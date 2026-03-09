import React, { FC } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product, useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const activeFavorite = isFavorite(product.id);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col relative group hover:shadow-md transition-all duration-300">
      <Link to={`/product/${product.id}`} className="block aspect-square bg-slate-100 relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </Link>
      
      <button 
        onClick={() => toggleFavorite(product)}
        className={`absolute top-3 right-3 p-2 rounded-full transition-all shadow-sm z-10 ${
          activeFavorite 
            ? 'bg-red-500 text-white scale-110' 
            : 'bg-white/90 text-slate-400 hover:text-red-500 hover:scale-110'
        }`}
      >
        <Heart size={18} fill={activeFavorite ? "currentColor" : "none"} />
      </button>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-bold text-slate-900 text-sm lg:text-base line-clamp-2 leading-snug hover:text-primary transition-colors h-10 lg:h-12">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-primary font-black text-lg">฿{product.price.toLocaleString()}</p>
            <span className="text-[10px] text-slate-400 line-through">฿{(product.price * 1.2).toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-primary text-white py-2.5 rounded-xl text-xs font-bold hover:bg-primary/90 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-sm shadow-primary/20"
          >
            <ShoppingCart size={14} />
            เพิ่มลงตะกร้า
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="w-full bg-slate-100 text-slate-600 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all text-center"
          >
            ดูรายละเอียด
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
