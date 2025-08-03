import { useTheme } from '@/contexts/ThemeContext';

export function LoadingSpinner() {
  const { currentTheme } = useTheme();
  
  return (
    <div className="text-center py-12">
      <div className={`inline-block animate-spin rounded-full h-8 w-8 border-b-2 ${
        currentTheme === 'theme-1' ? 'border-blue-500' :
        currentTheme === 'theme-2' ? 'border-yellow-500' :
        'border-pink-500'
      }`}></div>
      <p className="mt-4 theme-text-secondary">Loading products...</p>
    </div>
  );
}
