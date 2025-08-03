import { Product } from '@shared/schema';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { currentTheme } = useTheme();
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart",
      description: `"${product.title}" has been added to your cart.`,
    });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star text-yellow-400"></i>);
    }
    
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-yellow-400"></i>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-yellow-400"></i>);
    }
    
    return stars;
  };

  return (
    <div className={`theme-surface rounded-lg shadow-sm hover:shadow-lg theme-transition overflow-hidden transform hover:scale-105 ${
      currentTheme === 'theme-3' ? 'border-2 border-pink-200' : ''
    }`}>
      <div className="aspect-w-1 aspect-h-1 w-full">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-48 object-contain p-4 theme-background"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/400x400?text=No+Image';
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold theme-text mb-2 line-clamp-2 text-sm">
          {product.title}
        </h3>
        <p className="theme-text-secondary text-xs mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-4">
          <span className={`text-lg font-bold ${
            currentTheme === 'theme-1' ? 'text-blue-600' :
            currentTheme === 'theme-2' ? 'text-yellow-500' :
            'text-pink-600'
          }`}>
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center">
            <div className="flex text-sm">
              {renderStars(product.rating.rate)}
            </div>
            <span className="theme-text-secondary text-sm ml-1">
              ({product.rating.rate})
            </span>
          </div>
        </div>
        <button 
          onClick={handleAddToCart}
          className={`w-full py-2 rounded-md font-semibold theme-transition ${
            currentTheme === 'theme-1' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
            currentTheme === 'theme-2' ? 'bg-yellow-600 hover:bg-yellow-700 text-black' :
            'bg-pink-600 hover:bg-pink-700 text-white'
          }`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
