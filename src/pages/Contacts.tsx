import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const ContactsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs items={[{ label: 'Контакты' }]} className="mb-6" />
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">Контакты</h1>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {[
              { icon: Phone, title: 'Телефон', content: '+7 (495) 123-45-67' },
              { icon: Mail, title: 'Email', content: 'info@gocowy.ru' },
              { icon: MapPin, title: 'Адрес', content: 'г. Москва, ул. Примерная, д. 123' },
              { icon: Clock, title: 'Режим работы', content: 'Пн-Пт: 9:00-20:00, Сб-Вс: 10:00-18:00' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
                <item.icon className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-bold mb-4">Напишите нам</h2>
            <form className="space-y-4">
              <Input placeholder="Ваше имя" />
              <Input type="email" placeholder="Email" />
              <Input type="tel" placeholder="Телефон" />
              <Textarea placeholder="Сообщение" rows={4} />
              <Button type="submit" className="w-full">Отправить</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
