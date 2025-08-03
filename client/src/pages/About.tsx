import { useTheme } from '@/contexts/ThemeContext';

export default function About() {
  const { currentTheme } = useTheme();
  
  return (
    <section className="py-16 theme-background theme-transition">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-4xl font-bold text-center theme-text mb-8 animate-fade-in ${
            currentTheme === 'theme-1' ? 'font-inter' :
            currentTheme === 'theme-2' ? 'font-playfair' :
            'font-pacifico'
          }`}>
            About ThemeShop
          </h1>
          
          <div className="prose prose-lg mx-auto theme-text-secondary animate-fade-in">
            <p className="text-xl leading-relaxed mb-6">
              ThemeShop is a revolutionary multi-theme e-commerce platform that demonstrates the power of dynamic user interface design. Our application showcases three distinct visual themes, each offering a completely different user experience while maintaining consistent functionality.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 my-12 not-prose">
              <div className="text-center theme-surface p-6 rounded-lg theme-transition">
                <h3 className={`text-xl font-semibold theme-text mb-3 ${
                  currentTheme === 'theme-2' ? 'font-playfair' : ''
                }`}>
                  Theme 1: Minimal
                </h3>
                <p className="theme-text-secondary">Clean, modern design inspired by Scandinavian aesthetics with plenty of white space and subtle interactions.</p>
              </div>
              
              <div className="text-center theme-surface p-6 rounded-lg theme-transition">
                <h3 className={`text-xl font-semibold theme-text mb-3 ${
                  currentTheme === 'theme-2' ? 'font-playfair' : ''
                }`}>
                  Theme 2: Professional
                </h3>
                <p className="theme-text-secondary">Dark, sophisticated interface with sidebar navigation and serif typography for a professional feel.</p>
              </div>
              
              <div className="text-center theme-surface p-6 rounded-lg theme-transition">
                <h3 className={`text-xl font-semibold theme-text mb-3 ${
                  currentTheme === 'theme-2' ? 'font-playfair' : ''
                }`}>
                  Theme 3: Playful
                </h3>
                <p className="theme-text-secondary">Vibrant, colorful design with card-based layouts and playful typography for a fun shopping experience.</p>
              </div>
            </div>
            
            <h2 className={`text-2xl font-bold theme-text mb-4 ${
              currentTheme === 'theme-2' ? 'font-playfair' : ''
            }`}>
              Technical Implementation
            </h2>
            <ul className="list-disc list-inside space-y-2 theme-text-secondary">
              <li>Built with React and TypeScript for type safety and maintainability</li>
              <li>Styled with Tailwind CSS for rapid development and consistency</li>
              <li>State management through Context API for global theme switching</li>
              <li>Integration with FakeStore API for realistic product data</li>
              <li>Responsive design ensuring optimal experience across all devices</li>
              <li>Local storage persistence for user theme preferences</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
