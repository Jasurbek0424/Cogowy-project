import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Headphones, CreditCard, Star, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { RatingStars } from '@/components/RatingStars';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { homeReviews } from '@/data/reviews';

const Index = () => {
  const topProducts = products.filter(p => p.tags?.includes('Top')).slice(0, 4);
  const newProducts = products.filter(p => p.tags?.includes('New')).slice(0, 4);
  const saleProducts = products.filter(p => p.oldPrice).slice(0, 4);

  const features = [
    {
      icon: Truck,
      title: 'Бесплатная доставка',
      description: 'При заказе от 5 000 ₽ по Москве и МО',
    },
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Официальная гарантия от производителей',
    },
    {
      icon: Headphones,
      title: 'Поддержка 24/7',
      description: 'Консультации и помощь в выборе',
    },
    {
      icon: CreditCard,
      title: 'Удобная оплата',
      description: 'Наличные, карты, рассрочка',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-primary/10 overflow-hidden">
        <div className="container-custom py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="max-w-xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                Качественная сантехника для вашего дома
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Более 10 000 товаров от ведущих мировых брендов. Официальная гарантия, доставка по всей России.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/catalog">
                  <Button size="lg" className="gap-2">
                    Перейти в каталог
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="lg">
                    О компании
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop"
                alt="Современная ванная комната"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">10+ лет</p>
                    <p className="text-sm text-muted-foreground">на рынке</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Категории товаров</h2>
            <Link to="/catalog" className="text-primary hover:underline flex items-center gap-1">
              Все категории <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.slice(0, 8).map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group relative aspect-square rounded-xl overflow-hidden"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold mb-1">{category.name}</h3>
                  <p className="text-white/70 text-sm">{category.productCount} товаров</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Products */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Хиты продаж</h2>
            <Link to="/catalog?sort=popular" className="text-primary hover:underline flex items-center gap-1">
              Смотреть все <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-custom">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-10">Почему выбирают нас</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Новинки</h2>
            <Link to="/catalog?sort=newest" className="text-primary hover:underline flex items-center gap-1">
              Смотреть все <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Sale Products */}
      <section className="py-12 lg:py-16 bg-destructive/5">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">🔥 Скидки</h2>
            <Link to="/catalog?sale=true" className="text-primary hover:underline flex items-center gap-1">
              Все акции <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {saleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-custom">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-10">Наши бренды</h2>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                to={`/catalog?brand=${brand.slug}`}
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                <div className="h-12 flex items-center justify-center px-4 py-2 border border-border rounded-lg bg-card hover:shadow-md transition-shadow">
                  <span className="text-lg font-semibold text-foreground">{brand.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container-custom">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-10">Отзывы клиентов</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeReviews.map((review) => (
              <div
                key={review.id}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <RatingStars rating={review.rating} className="mb-3" />
                <p className="text-muted-foreground mb-4">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{review.author}</span>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-16 bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
            Нужна консультация?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Наши специалисты помогут подобрать сантехнику под ваш бюджет и интерьер. Звоните или оставьте заявку!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+74951234567">
              <Button size="lg" variant="secondary">
                📞 +7 (495) 123-45-67
              </Button>
            </a>
            <Link to="/contacts">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-black dark:text-white hover:bg-primary-foreground/10">
                Оставить заявку
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
