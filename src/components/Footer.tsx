import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-primary-foreground">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Gocowy.ru</h3>
            <p className="text-primary-foreground/70 mb-4">
              Ваш надежный магазин сантехники. Только качественная продукция от ведущих мировых брендов.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" aria-label="Telegram">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h4 className="font-semibold mb-4">Каталог</h4>
            <ul className="space-y-2">
              <li><Link to="/category/vannye" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Ванны</Link></li>
              <li><Link to="/category/unitazy" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Унитазы</Link></li>
              <li><Link to="/category/rakoviny" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Раковины</Link></li>
              <li><Link to="/category/smesiteli" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Смесители</Link></li>
              <li><Link to="/category/dushevye-kabiny" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Душевые кабины</Link></li>
              <li><Link to="/category/mebel" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Мебель для ванной</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold mb-4">Информация</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">О компании</Link></li>
              <li><Link to="/delivery" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Доставка и оплата</Link></li>
              <li><Link to="/contacts" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Контакты</Link></li>
              <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Гарантия</a></li>
              <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Возврат товара</a></li>
              <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Политика конфиденциальности</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+74951234567" className="hover:text-primary-foreground/80 transition-colors">+7 (495) 123-45-67</a>
                  <p className="text-sm text-primary-foreground/50">Бесплатно по России</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@gocowy.ru" className="hover:text-primary-foreground/80 transition-colors">info@gocowy.ru</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/70">г. Москва, ул. Примерная, д. 123</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div className="text-primary-foreground/70">
                  <p>Пн-Пт: 9:00 - 20:00</p>
                  <p>Сб-Вс: 10:00 - 18:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
            <p>© 2024 Gocowy.ru. Все права защищены.</p>
            <div className="flex items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/200px-MasterCard_Logo.svg.png" alt="MasterCard" className="h-6 opacity-70" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 opacity-70" />
              <span>Мир</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
