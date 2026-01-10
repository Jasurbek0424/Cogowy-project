import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, GitCompare } from 'lucide-react';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscount } from '@/lib/helpers';
import { RatingStars } from './RatingStars';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useComparison } from '@/context/ComparisonContext';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard = ({ product, className }: ProductCardProps) => {
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { addItem: addToComparison, isInComparison } = useComparison();
  
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const inComparison = isInComparison(product.id);
  const discount = product.oldPrice ? calculateDiscount(product.price, product.oldPrice) : null;

  return (
    <div className={cn(
      'group relative flex flex-col bg-card rounded-lg border border-border overflow-hidden transition-all duration-300 hover:shadow-product-hover',
      className
    )}>
      {/* Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {discount && (
          <span className="px-2 py-1 text-xs font-semibold bg-destructive text-destructive-foreground rounded">
            -{discount}%
          </span>
        )}
        {product.tags?.includes('New') && (
          <span className="px-2 py-1 text-xs font-semibold bg-success text-success-foreground rounded">
            Новинка
          </span>
        )}
        {product.tags?.includes('Top') && (
          <span className="px-2 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded">
            Хит
          </span>
        )}
      </div>

      {/* Action buttons */}
      <div className="absolute top-2 right-2 z-10 flex flex-col gap-1">
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product);
          }}
          className={cn(
            'p-2 rounded-full bg-background/80 backdrop-blur-sm transition-all duration-200 hover:bg-background',
            inWishlist ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'
          )}
          aria-label={inWishlist ? 'Удалить из избранного' : 'Добавить в избранное'}
        >
          <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
        </button>
        
        <button
          onClick={(e) => {
            e.preventDefault();
            addToComparison(product);
          }}
          className={cn(
            'p-2 rounded-full bg-background/80 backdrop-blur-sm transition-all duration-200 hover:bg-background',
            inComparison ? 'text-primary' : 'text-muted-foreground hover:text-primary'
          )}
          aria-label={inComparison ? 'Уже в сравнении' : 'Добавить к сравнению'}
        >
          <GitCompare className="w-5 h-5" />
        </button>
      </div>

      {/* Image */}
      <Link to={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-sm font-medium text-muted-foreground">Нет в наличии</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <Link 
          to={`/product/${product.slug}`}
          className="text-sm font-medium text-foreground line-clamp-2 hover:text-primary transition-colors mb-2"
        >
          {product.title}
        </Link>

        <RatingStars 
          rating={product.rating} 
          size="sm" 
          reviewCount={product.reviewCount}
          className="mb-3"
        />

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <Button
            onClick={(e) => {
              e.preventDefault();
              if (!inCart && product.inStock) {
                addItem(product);
              }
            }}
            disabled={!product.inStock || inCart}
            className="w-full"
            variant={inCart ? 'secondary' : 'default'}
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {inCart ? 'В корзине' : 'В корзину'}
          </Button>
        </div>
      </div>
    </div>
  );
};
