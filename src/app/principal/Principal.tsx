import { useState } from 'react';
import { Moon, Sun, Plus } from 'lucide-react';
import { SearchBar, type Filters } from './components/SearchBar';
import { RecipeCard } from './components/RecipeCard';
import { RankingSection } from './components/RankingSection';
import "../../styles/principal/index.css";

interface Recipe {
  id: number;
  title: string;
  description: string;
  category: string;
  tiempo: string;
  imageUrl: string;
}

const initialRecipes: Recipe[] = [
  {
    id: 1,
    title: 'Pasta Carbonara Clásica',
    description: 'Una receta italiana auténtica con huevos, queso pecorino y panceta. Cremosa y deliciosa.',
    category: 'Italiana',
    tiempo: 'Almuerzo',
    imageUrl: 'https://images.unsplash.com/photo-1627207644206-a2040d60ecad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGRpc2h8ZW58MXx8fHwxNzcxMDg1NTA4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Pastel de Chocolate Húmedo',
    description: 'El mejor pastel de chocolate que probarás. Súper húmedo, esponjoso y con un intenso sabor a chocolate.',
    category: 'Postres',
    tiempo: 'Postre',
    imageUrl: 'https://images.unsplash.com/photo-1700448293876-07dca826c161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwc2xpY2V8ZW58MXx8fHwxNzcxMTE3NTY0fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Pizza Margarita Casera',
    description: 'Pizza italiana tradicional con salsa de tomate fresco, mozzarella y albahaca. Crujiente y sabrosa.',
    category: 'Italiana',
    tiempo: 'Cena',
    imageUrl: 'https://images.unsplash.com/photo-1572815438941-36e4b94f4dda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGl6emElMjBmb29kfGVufDF8fHx8MTc3MTIwMDIwM3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Ensalada César Fresca',
    description: 'Ensalada clásica con lechuga romana, crutones crujientes, parmesano y aderezo César casero.',
    category: 'Ensaladas',
    tiempo: 'Almuerzo',
    imageUrl: 'https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3NzExMDY4OTl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    title: 'Galletas de Avena y Chocolate',
    description: 'Galletas caseras crujientes por fuera y suaves por dentro, con chips de chocolate y avena.',
    category: 'Postres',
    tiempo: 'Postre',
    imageUrl: 'https://images.unsplash.com/photo-1639694171537-250e3d924b6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lbWFkZSUyMGNvb2tpZXMlMjBkZXNzZXJ0fGVufDF8fHx8MTc3MTIwMDIwNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    title: 'Estofado de Carne Tradicional',
    description: 'Un estofado reconfortante con carne tierna, verduras y hierbas aromáticas. Perfecto para días fríos.',
    category: 'Principales',
    tiempo: 'Comida',
    imageUrl: 'https://images.unsplash.com/photo-1770164678276-081c38acd369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwc3RldyUyMGRpc2h8ZW58MXx8fHwxNzcxMjAwMjA0fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const rankedRecipes = [
  {
    id: 101,
    title: 'Sushi Premium Variado',
    imageUrl: 'https://images.unsplash.com/photo-1764183122524-974ccfb709fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXIlMjBqYXBhbmVzZXxlbnwxfHx8fDE3NzExMjc5MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    position: 1
  },
  {
    id: 102,
    title: 'Lasagna Clásica Italiana',
    imageUrl: 'https://images.unsplash.com/photo-1722528074366-05d258aa56ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNhZ25hJTIwaXRhbGlhbiUyMGRpc2h8ZW58MXx8fHwxNzcxMjAxMjI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    position: 2
  },
  {
    id: 103,
    title: 'Tacos al Pastor Mexicanos',
    imageUrl: 'https://images.unsplash.com/photo-1707603571504-86c1ea50903e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvcyUyMG1leGljYW4lMjBmb29kfGVufDF8fHx8MTc3MTEzOTQ3OXww&ixlib=rb-4.1.0&q=80&w=1080',
    position: 3
  },
  {
    id: 104,
    title: 'Pancakes Esponjosos con Miel',
    imageUrl: 'https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5jYWtlcyUyMGJyZWFrZmFzdCUyMHN5cnVwfGVufDF8fHx8MTc3MTE2MDc4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    position: 4
  },
  {
    id: 105,
    title: 'Ramen Japonés Tradicional',
    imageUrl: 'https://images.unsplash.com/photo-1627900440398-5db32dba8db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYW1lbiUyMGJvd2wlMjBub29kbGVzfGVufDF8fHx8MTc3MTIwMTIyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    position: 5
  },
  {
    id: 106,
    title: 'Tiramisú Italiano Auténtico',
    imageUrl: 'https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBjb2ZmZWV8ZW58MXx8fHwxNzcxMTA5OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    position: 6
  }
];

export default function App() {
  const [recipes] = useState<Recipe[]>(initialRecipes);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>(initialRecipes);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleSearch = (query: string, filters: Filters) => {
    let filtered = recipes;

    // Filter by search query
    if (query) {
      filtered = filtered.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query.toLowerCase()) ||
          recipe.description.toLowerCase().includes(query.toLowerCase()) ||
          recipe.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Filter by tiempos
    if (filters.tiempos.length > 0) {
      filtered = filtered.filter((recipe) =>
        filters.tiempos.includes(recipe.tiempo)
      );
    }

    // Filter by categorias
    if (filters.categorias.length > 0) {
      filtered = filtered.filter((recipe) =>
        filters.categorias.includes(recipe.category)
      );
    }

    setFilteredRecipes(filtered);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-b from-slate-900 to-slate-800' 
        : 'bg-gradient-to-b from-gray-50 to-white'
    }`}>
      {/* Header */}
      <header className={`border-b transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-900 border-slate-700' 
          : 'bg-white border-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-3xl transition-colors duration-300 ${
                isDarkMode ? 'text-[#F4CF85]' : 'text-[#2D728F]'
              }`}>Mi Recetario</h1>
              <p className={`mt-1 transition-colors duration-300 ${
                isDarkMode ? 'text-[#3B8EA5]/80' : 'text-[#3B8EA5]'
              }`}>Descubre y comparte deliciosas recetas</p>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'hover:bg-slate-800 text-[#F49E4C]' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button className="flex items-center gap-2 bg-[#F49E4C] hover:bg-[#F49E4C]/90 text-white px-6 py-3 rounded-xl transition-colors shadow-sm">
                <Plus className="w-5 h-5" />
                <span>Nueva</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className={`py-8 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-gradient-to-b from-slate-900 to-slate-800/50' 
          : 'bg-gradient-to-b from-white to-gray-50/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar onSearch={handleSearch} isDarkMode={isDarkMode} />
        </div>
      </div>

      {/* Ranking Section */}
      <RankingSection recipes={rankedRecipes} isDarkMode={isDarkMode} />

      {/* Recipes Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className={`mb-6 transition-colors duration-300 ${
          isDarkMode ? 'text-[#3B8EA5]' : 'text-[#3B8EA5]'
        }`}>
          {filteredRecipes.length} {filteredRecipes.length === 1 ? 'receta encontrada' : 'recetas encontradas'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              title={recipe.title}
              description={recipe.description}
              category={recipe.category}
              imageUrl={recipe.imageUrl}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-16">
            <p className={`text-lg transition-colors duration-300 ${
              isDarkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>No se encontraron recetas</p>
            <p className={`mt-2 transition-colors duration-300 ${
              isDarkMode ? 'text-gray-500' : 'text-gray-400'
            }`}>Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </main>
    </div>
  );
}