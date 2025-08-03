import { Link } from 'wouter';
import { useTheme } from '@/contexts/ThemeContext';

export function Footer() {
  const { currentTheme } = useTheme();
  
  return (
    <footer className="theme-surface border-t border-gray-200 py-12 theme-transition">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <i className={`fas fa-store text-xl ${
                currentTheme === 'theme-1' ? 'text-blue-600' :
                currentTheme === 'theme-2' ? 'text-yellow-500' :
                'text-pink-600'
              }`}></i>
              <span className={`font-bold ${
                currentTheme === 'theme-1' ? 'text-blue-600 font-inter' :
                currentTheme === 'theme-2' ? 'text-yellow-500 font-playfair' :
                'text-pink-600 font-pacifico'
              }`}>
                ThemeShop
              </span>
            </div>
            <p className="theme-text-secondary text-sm">
              Experience the future of e-commerce with dynamic theming and seamless user experiences.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold theme-text mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm theme-text-secondary">
              <li><Link href="/" className="hover:opacity-80 theme-transition">Home</Link></li>
              <li><Link href="/about" className="hover:opacity-80 theme-transition">About</Link></li>
              <li><Link href="/contact" className="hover:opacity-80 theme-transition">Contact</Link></li>
              <li><a href="#" className="hover:opacity-80 theme-transition">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold theme-text mb-4">Categories</h4>
            <ul className="space-y-2 text-sm theme-text-secondary">
              <li><a href="#" className="hover:opacity-80 theme-transition">Electronics</a></li>
              <li><a href="#" className="hover:opacity-80 theme-transition">Jewelry</a></li>
              <li><a href="#" className="hover:opacity-80 theme-transition">Men's Clothing</a></li>
              <li><a href="#" className="hover:opacity-80 theme-transition">Women's Clothing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold theme-text mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="theme-text-secondary hover:opacity-80 theme-transition">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="theme-text-secondary hover:opacity-80 theme-transition">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="theme-text-secondary hover:opacity-80 theme-transition">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="theme-text-secondary hover:opacity-80 theme-transition">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="theme-text-secondary text-sm">
            © 2024 ThemeShop. All rights reserved. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
