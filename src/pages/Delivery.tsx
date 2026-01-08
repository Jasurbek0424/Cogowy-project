import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Truck, Clock, MapPin, CreditCard } from 'lucide-react';

const DeliveryPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs items={[{ label: 'Доставка и оплата' }]} className="mb-6" />
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">Доставка и оплата</h1>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-card rounded-lg border border-border p-6">
            <Truck className="w-10 h-10 text-primary mb-4" />
            <h2 className="text-xl font-bold mb-3">Доставка по Москве</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Бесплатно при заказе от 5 000 ₽</li>
              <li>• Стоимость: 500 ₽ при заказе до 5 000 ₽</li>
              <li>• Срок: 1-2 рабочих дня</li>
            </ul>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <MapPin className="w-10 h-10 text-primary mb-4" />
            <h2 className="text-xl font-bold mb-3">Доставка по России</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Транспортными компаниями</li>
              <li>• Стоимость рассчитывается индивидуально</li>
              <li>• Срок: 3-14 рабочих дней</li>
            </ul>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">Способы оплаты</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Наличными курьеру', 'Банковской картой', 'Безналичный расчет', 'Рассрочка'].map((method) => (
            <div key={method} className="flex items-center gap-3 p-4 bg-muted rounded-lg">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>{method}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeliveryPage;
