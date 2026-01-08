import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { products } from '@/data/products';
import { searchProducts } from '@/lib/helpers';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(query);

  const searchResults = useMemo(() => {
    return searchProducts(products, query);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs items={[{ label: 'Поиск' }]} className="mb-6" />

        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">Поиск товаров</h1>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-2xl mb-8">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Введите название товара..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <Button type="submit" size="lg">
              Найти
            </Button>
          </div>
        </form>

        {/* Results */}
        {query ? (
          <>
            <p className="text-muted-foreground mb-6">
              {searchResults.length > 0 ? (
                <>
                  По запросу «<span className="font-medium text-foreground">{query}</span>» найдено{' '}
                  {searchResults.length} товаров
                </>
              ) : (
                <>
                  По запросу «<span className="font-medium text-foreground">{query}</span>» ничего не найдено
                </>
              )}
            </p>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {searchResults.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Попробуйте изменить поисковый запрос</p>
                <Link to="/catalog">
                  <Button>Перейти в каталог</Button>
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <SearchIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Введите название товара для поиска</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
