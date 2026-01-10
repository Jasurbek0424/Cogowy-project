import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingCart, Truck, Shield, Package, ChevronLeft, ChevronRight, Check, X, GitCompare } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCard } from '@/components/ProductCard';
import { RatingStars } from '@/components/RatingStars';
import { QuantitySelector } from '@/components/QuantitySelector';
import { ImageZoom } from '@/components/ImageZoom';
import { MobileStickyCart } from '@/components/MobileStickyCart';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { reviews } from '@/data/reviews';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useComparison } from '@/context/ComparisonContext';
import { formatPrice, calculateDiscount } from '@/lib/helpers';
import { cn } from '@/lib/utils';

const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { addItem: addToComparison, isInComparison } = useComparison();
  
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showStickyCart, setShowStickyCart] = useState(false);

  // Show sticky cart when scrolled past the add to cart button
  useEffect(() => {
    const handleScroll = () => {
      const threshold = 500; // pixels from top
      setShowStickyCart(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="container-custom py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Товар не найден</h1>
        <Link to="/catalog">
          <Button>Вернуться в каталог</Button>
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.slug === product.category);
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const inComparison = isInComparison(product.id);
  const discount = product.oldPrice ? calculateDiscount(product.price, product.oldPrice) : null;
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <div className="container-custom py-6">
        <Breadcrumbs
          items={[
            { label: 'Каталог', href: '/catalog' },
            ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
            { label: product.title },
          ]}
          className="mb-6"
        />

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
              {/* Image with zoom on desktop */}
              <div className="hidden lg:block w-full h-full">
                <ImageZoom
                  src={product.images[currentImageIndex]}
                  alt={product.title}
                  className="w-full h-full"
                />
              </div>
              
              {/* Regular image on mobile */}
              <img
                src={product.images[currentImageIndex]}
                alt={product.title}
                className="lg:hidden w-full h-full object-cover"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                {discount && (
                  <span className="px-3 py-1 text-sm font-semibold bg-destructive text-destructive-foreground rounded">
                    -{discount}%
                  </span>
                )}
                {product.tags?.includes('New') && (
                  <span className="px-3 py-1 text-sm font-semibold bg-success text-success-foreground rounded">
                    Новинка
                  </span>
                )}
              </div>

              {/* Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-background/80 rounded-full hover:bg-background transition-colors z-10"
                    aria-label="Предыдущее изображение"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-background/80 rounded-full hover:bg-background transition-colors z-10"
                    aria-label="Следующее изображение"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={cn(
                      'w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors',
                      currentImageIndex === index ? 'border-primary' : 'border-border'
                    )}
                  >
                    <img
                      src={image}
                      alt={`${product.title} - изображение ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 mb-4">
              <RatingStars
                rating={product.rating}
                showValue
                reviewCount={product.reviewCount}
              />
              <span className="text-sm text-muted-foreground">
                Артикул: {product.id.padStart(6, '0')}
              </span>
            </div>

            <p className="text-muted-foreground mb-6">{product.shortDescription}</p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              {product.inStock ? (
                <>
                  <Check className="w-5 h-5 text-success" />
                  <span className="text-success font-medium">В наличии</span>
                </>
              ) : (
                <>
                  <X className="w-5 h-5 text-destructive" />
                  <span className="text-destructive font-medium">Нет в наличии</span>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 mb-4">
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={10}
              />
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={!product.inStock || inCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {inCart ? 'В корзине' : 'В корзину'}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => toggleItem(product)}
                className={cn(inWishlist && 'text-destructive border-destructive')}
              >
                <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
              </Button>
            </div>

            {/* Comparison button */}
            <Button
              variant="ghost"
              className={cn(
                'mb-8 w-full',
                inComparison && 'text-primary'
              )}
              onClick={() => addToComparison(product)}
            >
              <GitCompare className="w-5 h-5 mr-2" />
              {inComparison ? 'Добавлено к сравнению' : 'Добавить к сравнению'}
            </Button>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <Truck className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-medium text-sm">Доставка</p>
                  <p className="text-xs text-muted-foreground">от 1-3 дней</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-medium text-sm">Гарантия</p>
                  <p className="text-xs text-muted-foreground">Официальная</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Package className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-medium text-sm">Возврат</p>
                  <p className="text-xs text-muted-foreground">14 дней</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="description"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
            >
              Описание
            </TabsTrigger>
            <TabsTrigger
              value="specs"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
            >
              Характеристики
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
            >
              Отзывы ({productReviews.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="pt-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground">{product.description}</p>
            </div>
          </TabsContent>
          
          <TabsContent value="specs" className="pt-6">
            <table className="w-full">
              <tbody>
                {product.specs.map((spec, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="py-3 text-muted-foreground w-1/3">{spec.key}</td>
                    <td className="py-3 font-medium">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TabsContent>
          
          <TabsContent value="reviews" className="pt-6">
            {productReviews.length > 0 ? (
              <div className="space-y-4">
                {productReviews.map((review) => (
                  <div key={review.id} className="bg-card rounded-lg p-4 border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{review.author}</span>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                    <RatingStars rating={review.rating} size="sm" className="mb-2" />
                    <p className="text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Отзывов пока нет. Будьте первым!</p>
            )}
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Похожие товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Cart Bar */}
      {showStickyCart && (
        <MobileStickyCart
          product={product}
          quantity={quantity}
          inCart={inCart}
          inWishlist={inWishlist}
          onAddToCart={handleAddToCart}
          onToggleWishlist={() => toggleItem(product)}
        />
      )}
    </div>
  );
};

export default ProductPage;
