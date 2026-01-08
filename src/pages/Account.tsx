import { useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User } from 'lucide-react';

const AccountPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-6">
        <Breadcrumbs items={[{ label: 'Личный кабинет' }]} className="mb-6" />
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">Личный кабинет</h1>

        <div className="max-w-md mx-auto">
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                <User className="w-10 h-10 text-muted-foreground" />
              </div>
            </div>

            <Tabs defaultValue="login">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Вход</TabsTrigger>
                <TabsTrigger value="register">Регистрация</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-4">
                <div><Label>Email</Label><Input type="email" placeholder="email@example.com" /></div>
                <div><Label>Пароль</Label><Input type="password" placeholder="••••••••" /></div>
                <Button className="w-full">Войти</Button>
              </TabsContent>
              
              <TabsContent value="register" className="space-y-4">
                <div><Label>Имя</Label><Input placeholder="Иван Иванов" /></div>
                <div><Label>Email</Label><Input type="email" placeholder="email@example.com" /></div>
                <div><Label>Телефон</Label><Input type="tel" placeholder="+7 (999) 123-45-67" /></div>
                <div><Label>Пароль</Label><Input type="password" placeholder="••••••••" /></div>
                <Button className="w-full">Зарегистрироваться</Button>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
