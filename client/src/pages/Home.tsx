import { useState } from 'react';
import { useProducts, useCategories } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { useTheme } from '@/contexts/ThemeContext';
import { Category } from '@shared/schema';

export default function Home() {
  const { currentTheme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>();
  
  const { data: products, isLoading: productsLoading, error: productsError, refetch } = useProducts(selectedCategory);
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  console.log("data", products, categories);
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  console.log(products);
  if (productsError) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="theme-surface rounded-lg p-8 max-w-md mx-auto">
          <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
          <h2 className="text-xl font-semibold theme-text mb-2">Error Loading Products</h2>
          <p className="theme-text-secondary mb-4">
            {productsError.message || 'Failed to load products from the store.'}
          </p>
          <button 
            onClick={() => refetch()}
            className={`px-6 py-2 rounded-md font-semibold theme-transition ${
              currentTheme === 'theme-1' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
              currentTheme === 'theme-2' ? 'bg-yellow-600 hover:bg-yellow-700 text-black' :
              'bg-pink-600 hover:bg-pink-700 text-white'
            }`}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className={`theme-surface py-16 theme-transition ${
        currentTheme === 'theme-3' ? 'bg-gradient-to-br from-yellow-100 to-pink-100' : ''
      }`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className={`text-4xl md:text-6xl font-bold theme-text mb-6 animate-fade-in ${
            currentTheme === 'theme-1' ? 'font-inter' :
            currentTheme === 'theme-2' ? 'font-playfair' :
            'font-pacifico'
          }`}>
            Welcome to ThemeShop
          </h1>
          <p className="text-lg md:text-xl theme-text-secondary mb-8 max-w-2xl mx-auto animate-fade-in">
            Experience seamless theme switching with three distinct visual experiences. Browse our collection of products with real-time theme changes.
          </p>
          <button 
            onClick={scrollToProducts}
            className={`px-8 py-3 rounded-lg font-semibold transform hover:scale-105 theme-transition animate-bounce-gentle ${
              currentTheme === 'theme-1' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
              currentTheme === 'theme-2' ? 'bg-yellow-600 hover:bg-yellow-700 text-black' :
              'bg-pink-600 hover:bg-pink-700 text-white'
            }`}
          >
            Explore Products
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 theme-background theme-transition">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-bold text-center theme-text mb-12 ${
            currentTheme === 'theme-2' ? 'font-playfair' : ''
          }`}>
            Theme Features
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 animate-fade-in">
            <div className="theme-surface p-6 rounded-lg shadow-sm hover:shadow-md theme-transition">
              <div className={`text-3xl mb-4 ${
                currentTheme === 'theme-1' ? 'text-blue-600' :
                currentTheme === 'theme-2' ? 'text-yellow-500' :
                'text-pink-600'
              }`}>
                <i className="fas fa-palette"></i>
              </div>
              <h3 className="text-xl font-semibold theme-text mb-3">Dynamic Theming</h3>
              <p className="theme-text-secondary">Switch between three completely different visual experiences with instant updates across all components.</p>
            </div>
            
            <div className="theme-surface p-6 rounded-lg shadow-sm hover:shadow-md theme-transition">
              <div className={`text-3xl mb-4 ${
                currentTheme === 'theme-1' ? 'text-blue-600' :
                currentTheme === 'theme-2' ? 'text-yellow-500' :
                'text-pink-600'
              }`}>
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3 className="text-xl font-semibold theme-text mb-3">Responsive Design</h3>
              <p className="theme-text-secondary">Optimized layouts that adapt beautifully across desktop, tablet, and mobile devices for each theme.</p>
            </div>
            
            <div className="theme-surface p-6 rounded-lg shadow-sm hover:shadow-md theme-transition">
              <div className={`text-3xl mb-4 ${
                currentTheme === 'theme-1' ? 'text-blue-600' :
                currentTheme === 'theme-2' ? 'text-yellow-500' :
                'text-pink-600'
              }`}>
                <i className="fas fa-save"></i>
              </div>
              <h3 className="text-xl font-semibold theme-text mb-3">Persistent Preferences</h3>
              <p className="theme-text-secondary">Your theme choice is saved locally and restored automatically when you return to the application.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 theme-surface theme-transition" id="products">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <h2 className={`text-3xl font-bold theme-text ${
              currentTheme === 'theme-2' ? 'font-playfair' : ''
            }`}>
              Featured Products
            </h2>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedCategory || ''} 
                onChange={(e) => setSelectedCategory(e.target.value as Category || undefined)}
                className="theme-background border border-gray-300 rounded-md px-3 py-2 text-sm theme-transition"
                disabled={categoriesLoading}
              >
                <option value="">All Categories</option>
                {categories?.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              
              <button 
                onClick={() => refetch()}
                disabled={productsLoading}
                className={`px-4 py-2 rounded-md theme-transition disabled:opacity-50 ${
                  currentTheme === 'theme-1' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
                  currentTheme === 'theme-2' ? 'bg-yellow-600 hover:bg-yellow-700 text-black' :
                  'bg-pink-600 hover:bg-pink-700 text-white'
                }`}
              >
                <i className="fas fa-refresh mr-2"></i>Refresh
              </button>
            </div>
          </div>
          
          {productsLoading ? (
            <LoadingSpinner />
          ) : products && products.length > 0 ? (
            <div className={`grid gap-6 animate-fade-in ${
              currentTheme === 'theme-3' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            }`}>
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <i className="fas fa-box-open text-4xl theme-text-secondary mb-4"></i>
              <h3 className="text-xl font-semibold theme-text mb-2">No Products Found</h3>
              <p className="theme-text-secondary">
                {selectedCategory 
                  ? `No products found in the "${selectedCategory}" category.`
                  : 'No products are currently available.'
                }
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}