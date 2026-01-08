import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/WishlistContext';

const FavoritesPage = () => {
  const { items, clearWishlist } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="container-custom py-12">
        <Breadcrumbs items={[{ label: 'Избранное' }]} className="mb-6" />
        <div className="text-center py-16">
          <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Список избранного пуст</h1>
          <p className="text-muted-foreground mb-6">
            Добавляйте понравившиеся товары, нажимая на сердечко
          </p>
          <Link to="/catalog">
            <Button size="lg">
              Перейти в каталог
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs items={[{ label: 'Избранное' }]} className="mb-6" />

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            Избранное
            <span className="text-muted-foreground font-normal text-lg ml-2">
              ({items.length})
            </span>
          </h1>
          <Button 
            variant="ghost" 
            onClick={clearWishlist}
            className="text-destructive hover:text-destructive"
          >
            Очистить все
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;
