import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Shield, Award, Users, TrendingUp } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs items={[{ label: 'О компании' }]} className="mb-6" />
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">О компании Cogowy</h1>
        
        <div className="prose max-w-none mb-12">
          <p className="text-lg text-muted-foreground">
            Cogowy.ru — ведущий интернет-магазин сантехники в России. Более 10 лет мы поставляем качественную продукцию от мировых брендов.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Shield, title: '10+ лет', desc: 'на рынке сантехники' },
            { icon: Award, title: '50+ брендов', desc: 'официальный дистрибьютор' },
            { icon: Users, title: '100 000+', desc: 'довольных клиентов' },
            { icon: TrendingUp, title: '10 000+', desc: 'товаров в каталоге' },
          ].map((item, i) => (
            <div key={i} className="text-center p-6 bg-card rounded-lg border border-border">
              <item.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
