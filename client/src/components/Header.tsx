import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useTheme, ThemeType } from '@/contexts/ThemeContext';

export function Header() {
  const { currentTheme, setTheme } = useTheme();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as ThemeType);
  };

  const isActivePage = (path: string) => {
    return location === path;
  };

  const getLinkClass = (path: string) => {
    const baseClass = "theme-text hover:opacity-80 theme-transition";
    return isActivePage(path) ? `${baseClass} font-semibold` : baseClass;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 theme-surface shadow-sm border-b border-gray-200 theme-transition">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <i className={`fas fa-store text-2xl ${
            currentTheme === 'theme-1' ? 'text-blue-600' :
            currentTheme === 'theme-2' ? 'text-yellow-500' :
            'text-pink-600'
          }`}></i>
          <span className={`text-xl font-bold ${
            currentTheme === 'theme-1' ? 'text-blue-600 font-inter' :
            currentTheme === 'theme-2' ? 'text-yellow-500 font-playfair' :
            'text-pink-600 font-pacifico'
          }`}>
            ThemeShop
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className={getLinkClass('/')}>
            Home
          </Link>
          <Link href="/about" className={getLinkClass('/about')}>
            About
          </Link>
          <Link href="/contact" className={getLinkClass('/contact')}>
            Contact
          </Link>
        </nav>
        
        {/* Theme Selector & Mobile Menu */}
        <div className="flex items-center space-x-4">
          <select 
            value={currentTheme} 
            onChange={handleThemeChange}
            className="theme-background border border-gray-300 rounded-md px-3 py-2 text-sm theme-transition focus:outline-none focus:ring-2 focus:ring-opacity-50"
            style={{
              focusRingColor: currentTheme === 'theme-1' ? '#3B82F6' :
                            currentTheme === 'theme-2' ? '#F59E0B' :
                            '#EC4899'
            }}
          >
            <option value="theme-1">Theme 1 - Minimal</option>
            <option value="theme-2">Theme 2 - Dark</option>
            <option value="theme-3">Theme 3 - Colorful</option>
          </select>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden theme-text"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden theme-surface border-t border-gray-200 theme-transition">
          <nav className="container mx-auto px-4 py-3 space-y-2">
            <Link 
              href="/" 
              className={`block ${getLinkClass('/')}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`block ${getLinkClass('/about')}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`block ${getLinkClass('/contact')}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
