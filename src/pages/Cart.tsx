import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { QuantitySelector } from '@/components/QuantitySelector';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/helpers';

const CartPage = () => {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-custom py-12">
        <Breadcrumbs items={[{ label: 'Корзина' }]} className="mb-6" />
        <div className="text-center py-16">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Корзина пуста</h1>
          <p className="text-muted-foreground mb-6">
            Добавьте товары из каталога, чтобы оформить заказ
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
        <Breadcrumbs items={[{ label: 'Корзина' }]} className="mb-6" />

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Корзина</h1>
          <Button variant="ghost" onClick={clearCart} className="text-destructive hover:text-destructive">
            Очистить корзину
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 bg-card rounded-lg border border-border"
              >
                <Link
                  to={`/product/${item.product.slug}`}
                  className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="font-medium text-foreground hover:text-primary transition-colors line-clamp-2"
                  >
                    {item.product.title}
                  </Link>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-foreground">
                      {formatPrice(item.product.price)}
                    </span>
                    {item.product.oldPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(item.product.oldPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <QuantitySelector
                      value={item.quantity}
                      onChange={(qty) => updateQuantity(item.product.id, qty)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.product.id)}
                      className="text-destructive hover:text-destructive"
                      aria-label="Удалить товар"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="hidden sm:block text-right">
                  <span className="font-bold text-lg">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card rounded-lg border border-border p-6">
              <h2 className="text-lg font-bold mb-4">Итого</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Товары ({items.length})</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Доставка</span>
                  <span className="text-success">Бесплатно</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>К оплате</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <Button size="lg" className="w-full mb-3">
                Оформить заказ
              </Button>
              
              <Link to="/catalog">
                <Button variant="outline" className="w-full">
                  Продолжить покупки
                </Button>
              </Link>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Нажимая кнопку «Оформить заказ», вы соглашаетесь с условиями публичной оферты
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
