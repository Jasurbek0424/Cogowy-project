import { ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/types';

interface MobileStickyCartProps {
  product: Product;
  quantity: number;
  inCart: boolean;
  inWishlist: boolean;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
}

export const MobileStickyCart = ({
  product,
  quantity,
  inCart,
  inWishlist,
  onAddToCart,
  onToggleWishlist,
}: MobileStickyCartProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background border-t border-border shadow-lg animate-fade-in">
      <div className="container-custom py-3">
        <div className="flex items-center gap-3">
          {/* Price info */}
          <div className="flex-shrink-0">
            <p className="text-lg font-bold text-foreground">
              {formatPrice(product.price * quantity)}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-muted-foreground">
                {quantity} шт. × {formatPrice(product.price)}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex-1 flex items-center gap-2">
            <Button
              onClick={onAddToCart}
              disabled={!product.inStock || inCart}
              className="flex-1"
              size="lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {inCart ? 'В корзине' : 'В корзину'}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={onToggleWishlist}
              className={cn(
                'flex-shrink-0 px-3',
                inWishlist && 'text-destructive border-destructive'
              )}
            >
              <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
