import { useState } from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RankedRecipe {
  id: number;
  title: string;
  imageUrl: string;
  position: number;
}

interface RankingSectionProps {
  recipes: RankedRecipe[];
  isDarkMode: boolean;
}

export function RankingSection({ recipes, isDarkMode }: RankingSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const recipesPerPage = 3;

  const handlePrevious = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, recipes.length - recipesPerPage) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => 
      prev >= recipes.length - recipesPerPage ? 0 : prev + 1
    );
  };

  const visibleRecipes = recipes.slice(currentIndex, currentIndex + recipesPerPage);

  const getPositionColor = (position: number) => {
    if (position === 1) return 'bg-gradient-to-br from-yellow-400 to-yellow-600';
    if (position === 2) return 'bg-gradient-to-br from-gray-300 to-gray-500';
    if (position === 3) return 'bg-gradient-to-br from-amber-600 to-amber-800';
    return 'bg-gradient-to-br from-[#F49E4C] to-[#F49E4C]/80';
  };

  return (
    <div className={`py-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-900/50' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Trophy className={`w-6 h-6 transition-colors duration-300 ${
              isDarkMode ? 'text-[#F4CF85]' : 'text-[#F49E4C]'
            }`} />
            <h2 className={`text-2xl font-medium transition-colors duration-300 ${
              isDarkMode ? 'text-[#F4CF85]' : 'text-[#2D728F]'
            }`}>
              Ranking de Recetas
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevious}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-slate-700 text-[#3B8EA5]' 
                  : 'bg-white hover:bg-gray-100 text-[#2D728F]'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-slate-700 text-[#3B8EA5]' 
                  : 'bg-white hover:bg-gray-100 text-[#2D728F]'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Ranking Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className={`relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group ${
                isDarkMode ? 'hover:shadow-slate-900/50' : ''
              }`}
            >
              {/* Position Badge */}
              <div className={`absolute top-4 left-4 z-10 w-12 h-12 rounded-full ${getPositionColor(recipe.position)} flex items-center justify-center shadow-lg`}>
                <span className="text-white font-bold text-lg">#{recipe.position}</span>
              </div>

              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <ImageWithFallback
                  src={recipe.imageUrl}
                  alt={recipe.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-lg font-medium leading-tight">
                  {recipe.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: Math.ceil(recipes.length - recipesPerPage + 1) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? isDarkMode 
                    ? 'bg-[#F4CF85] w-8' 
                    : 'bg-[#F49E4C] w-8'
                  : isDarkMode
                    ? 'bg-slate-700'
                    : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
