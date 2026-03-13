import { ImageWithFallback } from './figma/ImageWithFallback';

interface RecipeCardProps {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  isDarkMode: boolean;
}

export function RecipeCard({ title, description, category, imageUrl, isDarkMode }: RecipeCardProps) {
  return (
    <div className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${
      isDarkMode 
        ? 'bg-slate-800/50 hover:shadow-slate-900/50' 
        : 'bg-white'
    }`}>
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        <span className={`absolute top-4 right-4 backdrop-blur-sm px-4 py-2 rounded-full text-sm transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-white/90 text-[#2D728F] font-medium' 
            : 'bg-white/95 text-[#2D728F]'
        }`}>
          {category}
        </span>
      </div>
      <div className="p-6">
        <h3 className={`mb-2 transition-colors duration-300 ${
          isDarkMode ? 'text-[#F4CF85]' : 'text-[#2D728F]'
        }`}>{title}</h3>
        <p className={`text-sm leading-relaxed transition-colors duration-300 ${
          isDarkMode ? 'text-[#3B8EA5]/90' : 'text-gray-600'
        }`}>{description}</p>
      </div>
    </div>
  );
}