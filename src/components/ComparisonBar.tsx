import { Link } from 'react-router-dom';
import { X, ArrowRight, GitCompare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useComparison } from '@/context/ComparisonContext';
import { cn } from '@/lib/utils';

export const ComparisonBar = () => {
  const { items, removeItem, clearAll } = useComparison();

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border shadow-lg animate-fade-in lg:bottom-0">
      <div className="container-custom py-3">
        <div className="flex items-center gap-4">
          {/* Icon and title */}
          <div className="hidden sm:flex items-center gap-2 text-primary">
            <GitCompare className="w-5 h-5" />
            <span className="font-medium">Сравнение</span>
          </div>

          {/* Product thumbnails */}
          <div className="flex-1 flex items-center gap-2 overflow-x-auto">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border border-border bg-muted group"
              >
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                  aria-label={`Удалить ${item.title} из сравнения`}
                >
                  <X className="w-4 h-4 text-background" />
                </button>
              </div>
            ))}
            
            {/* Empty slots */}
            {Array.from({ length: 4 - items.length }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 border-dashed border-border bg-muted/50"
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="text-muted-foreground hover:text-destructive"
            >
              Очистить
            </Button>
            <Link to="/comparison">
              <Button size="sm" className="gap-2">
                Сравнить
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
