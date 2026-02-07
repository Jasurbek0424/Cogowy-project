import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, ChevronDown, Sun, Moon, LayoutGrid, Bath, Package, Droplet, Droplets, Truck, Building2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTheme } from 'next-themes';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { categories } from '@/data/categories';
import { cn } from '@/lib/utils';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => setMounted(true), []);

  const isDark = mounted && (resolvedTheme ?? theme) === 'dark';
  const { itemCount: wishlistCount } = useWishlist();

  const navItems = [
    { to: '/catalog', label: 'Каталог', icon: LayoutGrid },
    { to: '/category/vannye', label: 'Ванны', icon: Bath },
    { to: '/category/unitazy', label: 'Унитазы', icon: Package },
    { to: '/category/rakoviny', label: 'Раковины', icon: Droplet },
    { to: '/category/smesiteli', label: 'Смесители', icon: Droplets },
    { to: '/delivery', label: 'Доставка', icon: Truck },
    { to: '/about', label: 'О компании', icon: Building2 },
    { to: '/contacts', label: 'Контакты', icon: Phone },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-custom py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="hidden md:flex items-center gap-4">
              <span>📞 +7 (495) 123-45-67</span>
              <span>📧 info@cogowy.ru</span>
            </div>
            <div className="flex items-center gap-4 mx-auto md:mx-0">
              <span>Бесплатная доставка от 5 000 ₽</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container-custom py-4">
        <div className="flex items-center gap-4 lg:gap-8">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary">
              Cogowy
              <span className="text-muted-foreground text-sm font-normal ml-1 hidden sm:inline">
                .ru
              </span>
            </h1>
          </Link>

          {/* Categories dropdown - Desktop */}
          <div className="hidden lg:block relative">
            <Button
              variant="secondary"
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className="gap-2"
            >
              <Menu className="w-4 h-4" />
              Каталог
              <ChevronDown className={cn('w-4 h-4 transition-transform', isCategoriesOpen && 'rotate-180')} />
            </Button>
            
            {isCategoriesOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsCategoriesOpen(false)}
                />
                <div className="absolute top-full left-0 mt-2 w-64 bg-card rounded-lg border border-border shadow-lg z-50 overflow-hidden">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      to={`/category/${category.slug}`}
                      onClick={() => setIsCategoriesOpen(false)}
                      className="flex items-center justify-between px-4 py-3 hover:bg-muted transition-colors"
                    >
                      <span>{category.name}</span>
                      <span className="text-sm text-muted-foreground">{category.productCount}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Поиск товаров..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4"
              />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-auto">
            <Link to="/favorites">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Button>
            </Link>
            
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
            
            <Link to="/account" className="hidden sm:block">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="hidden sm:flex"
              aria-label={isDark ? 'Светлая тема' : 'Тёмная тема'}
            >
              {mounted ? (isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />) : <span className="w-5 h-5 block" />}
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="mt-4 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </form>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:block border-t border-border">
        <div className="container-custom">
          <ul className="flex items-center gap-6 py-3 text-sm">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <Link to={to} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-custom py-4">
            <nav className="flex flex-col gap-2">
              {navItems.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                </Link>
              ))}
              <hr className="my-2" />
              <Link
                to="/account"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition-colors"
              >
                <User className="w-4 h-4 flex-shrink-0" />
                Личный кабинет
              </Link>
              <button
                type="button"
                onClick={() => {
                  setTheme(isDark ? 'light' : 'dark');
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition-colors text-left w-full sm:hidden"
              >
                {mounted && (isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />)}
                {mounted && (isDark ? 'Светлая тема' : 'Тёмная тема')}
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
