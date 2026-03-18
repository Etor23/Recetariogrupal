import { useState } from 'react';
import { Search, ChevronDown, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';

export interface Filters {
  tiempos: string[];
  categorias: string[];
}

interface SearchBarProps {
  onSearch: (query: string, filters: Filters) => void;
  isDarkMode: boolean;
}

export function SearchBar({ onSearch, isDarkMode }: SearchBarProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<Filters>({
    tiempos: [],
    categorias: []
  });

  const tiemposOptions = ['Desayuno', 'Almuerzo', 'Comida', 'Cena', 'Postre'];
  const categoriasOptions = ['Italiana', 'En horno', 'Mexicana', 'Asiática', 'Vegetariana', 'Postres'];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value, selectedFilters);
  };

  const handleCheckboxChange = (type: 'tiempos' | 'categorias', value: string) => {
    setSelectedFilters(prev => {
      const currentList = prev[type];
      const newList = currentList.includes(value)
        ? currentList.filter(item => item !== value)
        : [...currentList, value];
      
      const newFilters = { ...prev, [type]: newList };
      onSearch(searchQuery, newFilters);
      return newFilters;
    });
  };

  const getActiveFiltersCount = () => {
    return selectedFilters.tiempos.length + selectedFilters.categorias.length;
  };

  return (
    <div className="relative w-full">
      <div className={`relative flex items-center rounded-xl shadow-sm border transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-800/50 border-slate-700/50' 
          : 'bg-white border-gray-100'
      }`}>
        <Search className={`absolute left-4 w-5 h-5 transition-colors duration-300 ${
          isDarkMode ? 'text-[#3B8EA5]/60' : 'text-[#3B8EA5]'
        }`} />
        
        <input
          type="text"
          placeholder="Buscar recetas, ingredientes, categorías..."
          value={searchQuery}
          onChange={handleSearch}
          className={`flex-1 pl-12 pr-4 py-4 bg-transparent outline-none transition-colors duration-300 ${
            isDarkMode 
              ? 'text-[#3B8EA5] placeholder:text-[#3B8EA5]/40' 
              : 'text-gray-700 placeholder:text-[#3B8EA5]/60'
          }`}
        />

        <div className="relative">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-4 py-2 mr-2 rounded-lg transition-colors ${
              isDarkMode 
                ? 'bg-[#3B8EA5]/20 text-[#3B8EA5] hover:bg-[#3B8EA5]/30' 
                : 'bg-[#3B8EA5]/10 text-[#2D728F] hover:bg-[#3B8EA5]/20'
            }`}
          >
            <span className="text-sm font-medium">
              Filtros {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>

          {isFilterOpen && (
            <div className={`absolute right-2 mt-2 w-72 rounded-lg shadow-lg border z-10 overflow-hidden transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-gray-100'
            }`}>
              {/* Nueva Categoría Button */}
              <div className={`p-2 border-b transition-colors duration-300 ${
                isDarkMode ? 'border-slate-700' : 'border-gray-100'
              }`}>
                <button
                  onClick={() => navigate('/nueva-categoria')}
                  className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                    isDarkMode
                      ? 'bg-[#F49E4C]/20 text-[#F4CF85] hover:bg-[#F49E4C]/30'
                      : 'bg-[#F49E4C]/10 text-[#2D728F] hover:bg-[#F49E4C]/20'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  Nueva Categoría
                </button>
              </div>

              {/* Tiempos Section */}
              <div className={`border-b transition-colors duration-300 ${
                isDarkMode ? 'border-slate-700' : 'border-gray-100'
              }`}>
                <div className={`px-4 py-3 transition-colors duration-300 ${
                  isDarkMode ? 'bg-slate-900' : 'bg-gray-50'
                }`}>
                  <h3 className={`font-medium transition-colors duration-300 ${
                    isDarkMode ? 'text-[#3B8EA5]' : 'text-[#2D728F]'
                  }`}>Tiempos</h3>
                </div>
                <div className="px-4 py-3 space-y-2">
                  {tiemposOptions.map((tiempo) => (
                    <label
                      key={tiempo}
                      className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-colors ${
                        isDarkMode 
                          ? 'hover:bg-slate-700' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedFilters.tiempos.includes(tiempo)}
                        onChange={() => handleCheckboxChange('tiempos', tiempo)}
                        className="w-4 h-4 rounded border-gray-300 text-[#3B8EA5] focus:ring-[#3B8EA5] cursor-pointer"
                      />
                      <span className={`text-sm transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>{tiempo}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Categorías Section */}
              <div>
                <div className={`px-4 py-3 transition-colors duration-300 ${
                  isDarkMode ? 'bg-slate-900' : 'bg-gray-50'
                }`}>
                  <h3 className={`font-medium transition-colors duration-300 ${
                    isDarkMode ? 'text-[#3B8EA5]' : 'text-[#2D728F]'
                  }`}>Categorías</h3>
                </div>
                <div className="px-4 py-3 space-y-2">
                  {categoriasOptions.map((categoria) => (
                    <label
                      key={categoria}
                      className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-colors ${
                        isDarkMode 
                          ? 'hover:bg-slate-700' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedFilters.categorias.includes(categoria)}
                        onChange={() => handleCheckboxChange('categorias', categoria)}
                        className="w-4 h-4 rounded border-gray-300 text-[#3B8EA5] focus:ring-[#3B8EA5] cursor-pointer"
                      />
                      <span className={`text-sm transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>{categoria}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters Button */}
              {getActiveFiltersCount() > 0 && (
                <div className={`px-4 py-3 border-t transition-colors duration-300 ${
                  isDarkMode ? 'border-slate-700' : 'border-gray-100'
                }`}>
                  <button
                    onClick={() => {
                      const emptyFilters = { tiempos: [], categorias: [] };
                      setSelectedFilters(emptyFilters);
                      onSearch(searchQuery, emptyFilters);
                    }}
                    className="w-full py-2 text-sm text-[#F49E4C] hover:text-[#F49E4C]/80 font-medium transition-colors"
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}