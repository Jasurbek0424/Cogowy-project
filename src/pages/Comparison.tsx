import { Link } from 'react-router-dom';
import { X, ShoppingCart, Heart, GitCompare } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RatingStars } from '@/components/RatingStars';
import { Button } from '@/components/ui/button';
import { useComparison } from '@/context/ComparisonContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice } from '@/lib/helpers';
import { cn } from '@/lib/utils';

const ComparisonPage = () => {
  const { items, removeItem, clearAll } = useComparison();
  const { addItem: addToCart, isInCart } = useCart();
  const { toggleItem: toggleWishlist, isInWishlist } = useWishlist();

  // Collect all unique spec keys from all products
  const allSpecKeys = Array.from(
    new Set(items.flatMap((item) => item.specs.map((spec) => spec.key)))
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container-custom py-12 text-center">
          <div className="max-w-md mx-auto">
            <GitCompare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4">Сравнение пусто</h1>
            <p className="text-muted-foreground mb-6">
              Добавьте товары для сравнения, нажав на иконку сравнения на карточке товара
            </p>
            <Link to="/catalog">
              <Button size="lg">Перейти в каталог</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs
          items={[{ label: 'Сравнение товаров' }]}
          className="mb-6"
        />

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            Сравнение товаров ({items.length})
          </h1>
          <Button variant="outline" onClick={clearAll}>
            Очистить всё
          </Button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th className="text-left p-4 bg-muted font-medium text-muted-foreground w-48">
                  Характеристика
                </th>
                {items.map((item) => (
                  <th key={item.id} className="p-4 bg-muted w-64">
                    <div className="relative">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/90 transition-colors"
                        aria-label={`Удалить ${item.title} из сравнения`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                      
                      <Link to={`/product/${item.slug}`} className="block">
                        <div className="aspect-square w-32 mx-auto mb-3 bg-background rounded-lg overflow-hidden">
                          <img
                            src={item.images[0]}
                            alt={item.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform"
                          />
                        </div>
                        <h3 className="font-medium text-foreground text-sm line-clamp-2 hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Price Row */}
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Цена</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-lg font-bold text-foreground">
                        {formatPrice(item.price)}
                      </span>
                      {item.oldPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(item.oldPrice)}
                        </span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Rating Row */}
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Рейтинг</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4">
                    <div className="flex justify-center">
                      <RatingStars rating={item.rating} showValue size="sm" />
                    </div>
                  </td>
                ))}
              </tr>

              {/* Stock Row */}
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Наличие</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4 text-center">
                    <span
                      className={cn(
                        'font-medium',
                        item.inStock ? 'text-success' : 'text-destructive'
                      )}
                    >
                      {item.inStock ? 'В наличии' : 'Нет в наличии'}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Brand Row */}
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Бренд</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4 text-center font-medium">
                    {item.brand}
                  </td>
                ))}
              </tr>

              {/* Dynamic Specs */}
              {allSpecKeys.map((key) => (
                <tr key={key} className="border-b border-border">
                  <td className="p-4 font-medium text-muted-foreground">{key}</td>
                  {items.map((item) => {
                    const spec = item.specs.find((s) => s.key === key);
                    return (
                      <td key={item.id} className="p-4 text-center">
                        {spec?.value || '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Actions Row */}
              <tr>
                <td className="p-4 font-medium text-muted-foreground">Действия</td>
                {items.map((item) => {
                  const inCart = isInCart(item.id);
                  const inWishlist = isInWishlist(item.id);
                  
                  return (
                    <td key={item.id} className="p-4">
                      <div className="flex flex-col items-center gap-2">
                        <Button
                          onClick={() => !inCart && item.inStock && addToCart(item)}
                          disabled={!item.inStock || inCart}
                          variant={inCart ? 'secondary' : 'default'}
                          className="w-full"
                          size="sm"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {inCart ? 'В корзине' : 'В корзину'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleWishlist(item)}
                          className={cn(
                            'w-full',
                            inWishlist && 'text-destructive border-destructive'
                          )}
                        >
                          <Heart className={cn('w-4 h-4 mr-2', inWishlist && 'fill-current')} />
                          {inWishlist ? 'В избранном' : 'В избранное'}
                        </Button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ComparisonPage;
