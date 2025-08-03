import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeType = 'theme-1' | 'theme-2' | 'theme-3';

interface ThemeContextType {
  currentTheme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('theme-1');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem('selectedTheme') as ThemeType;
    if (savedTheme && ['theme-1', 'theme-2', 'theme-3'].includes(savedTheme)) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    // Apply theme classes to document body
    document.body.className = '';
    document.body.classList.add(currentTheme, 'theme-transition');
    
    // Update CSS custom properties based on theme
    const root = document.documentElement;
    
    if (currentTheme === 'theme-1') {
      root.style.setProperty('--theme-primary', 'hsl(214, 95%, 58%)');
      root.style.setProperty('--theme-secondary', 'hsl(215, 20%, 42%)');
      root.style.setProperty('--theme-background', 'hsl(0, 0%, 100%)');
      root.style.setProperty('--theme-surface', 'hsl(210, 40%, 98%)');
      root.style.setProperty('--theme-text', 'hsl(215, 25%, 16%)');
      root.style.setProperty('--theme-text-secondary', 'hsl(215, 20%, 42%)');
    } else if (currentTheme === 'theme-2') {
      root.style.setProperty('--theme-primary', 'hsl(45, 93%, 47%)');
      root.style.setProperty('--theme-secondary', 'hsl(220, 13%, 43%)');
      root.style.setProperty('--theme-background', 'hsl(215, 28%, 17%)');
      root.style.setProperty('--theme-surface', 'hsl(215, 25%, 27%)');
      root.style.setProperty('--theme-text', 'hsl(210, 40%, 98%)');
      root.style.setProperty('--theme-text-secondary', 'hsl(215, 20%, 83%)');
    } else if (currentTheme === 'theme-3') {
      root.style.setProperty('--theme-primary', 'hsl(322, 81%, 60%)');
      root.style.setProperty('--theme-secondary', 'hsl(258, 89%, 66%)');
      root.style.setProperty('--theme-background', 'hsl(49, 89%, 91%)');
      root.style.setProperty('--theme-surface', 'hsl(0, 0%, 100%)');
      root.style.setProperty('--theme-text', 'hsl(215, 25%, 27%)');
      root.style.setProperty('--theme-text-secondary', 'hsl(220, 13%, 43%)');
    }
  }, [currentTheme]);

  const setTheme = (theme: ThemeType) => {
    setIsTransitioning(true);
    
    // Smooth transition effect
    document.body.style.opacity = '0.8';
    
    setTimeout(() => {
      setCurrentTheme(theme);
      localStorage.setItem('selectedTheme', theme);
      
      setTimeout(() => {
        document.body.style.opacity = '1';
        setIsTransitioning(false);
      }, 150);
    }, 150);
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
}
