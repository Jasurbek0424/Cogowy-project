import { useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { ZoomIn } from 'lucide-react';

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
}

export const ImageZoom = ({ src, alt, className }: ImageZoomProps) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setPosition({ x, y });
  }, []);

  const handleMouseEnter = () => setIsZoomed(true);
  const handleMouseLeave = () => setIsZoomed(false);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden cursor-zoom-in group',
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={src}
        alt={alt}
        className={cn(
          'w-full h-full object-cover transition-transform duration-300',
          isZoomed && 'scale-150'
        )}
        style={isZoomed ? {
          transformOrigin: `${position.x}% ${position.y}%`
        } : undefined}
      />
      
      {/* Zoom indicator */}
      <div className={cn(
        'absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-sm text-muted-foreground transition-opacity duration-200',
        isZoomed ? 'opacity-0' : 'opacity-100 group-hover:opacity-100'
      )}>
        <ZoomIn className="w-4 h-4" />
        <span className="hidden sm:inline">Наведите для увеличения</span>
      </div>
    </div>
  );
};
