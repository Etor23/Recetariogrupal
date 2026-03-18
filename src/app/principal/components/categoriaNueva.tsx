import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import { toast } from "sonner";

export function AddCategory() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [creationDate, setCreationDate] = useState("");
    const [isDarkMode, setIsDarkMode] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !description || !creationDate) {
            toast.error("Por favor completa todos los campos requeridos");
            return;
        }

        toast.success("¡Categoría guardada exitosamente!");
        setTimeout(() => navigate("/"), 1500);
    };

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDarkMode
            ? 'bg-gradient-to-b from-slate-900 to-slate-800'
            : 'bg-gradient-to-b from-gray-50 to-white'
        }`}>
            {/* Header */}
            <header className={`border-b transition-colors duration-300 ${isDarkMode
                ? 'bg-slate-900 border-slate-700'
                : 'bg-white border-gray-100'
            }`}>
                <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
                    <button
                        onClick={() => navigate("/")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDarkMode
                            ? 'text-[#3B8EA5] hover:bg-slate-800'
                            : 'text-[#2D728F] hover:bg-gray-100'
                        }`}
                    >
                        <ArrowLeft size={20} />
                        <span className="font-medium">Volver</span>
                    </button>
                    <button
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className={`p-2 rounded-lg transition-colors ${isDarkMode
                            ? 'hover:bg-slate-800 text-[#F49E4C]'
                            : 'hover:bg-gray-100 text-gray-600'
                        }`}
                    >
                        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                </div>
            </header>

            <div className="max-w-2xl mx-auto px-6 py-12">
                <h1 className={`text-3xl mb-12 text-center font-medium transition-colors duration-300 ${isDarkMode ? 'text-[#F4CF85]' : 'text-[#2D728F]'
                    }`}>Nueva Categoría</h1>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Nombre */}
                    <div className="flex justify-center">
                        <div className="w-full max-w-md">
                            <label
                                htmlFor="name"
                                className={`text-sm mb-3 block font-medium transition-colors duration-300 ${isDarkMode ? 'text-[#3B8EA5]' : 'text-[#2D728F]'
                                    }`}
                            >
                                Nombre
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Nombre de la categoría"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors duration-300 ${isDarkMode
                                    ? 'bg-slate-800/50 border-slate-700/50 text-gray-100 placeholder:text-gray-500 focus:border-[#3B8EA5]'
                                    : 'bg-white border-gray-200 text-gray-800 placeholder:text-gray-400 focus:border-[#3B8EA5]'
                                }`}
                            />
                        </div>
                    </div>

                    {/* Descripción */}
                    <div>
                        <label
                            htmlFor="description"
                            className={`text-sm mb-3 block font-medium transition-colors duration-300 ${isDarkMode ? 'text-[#3B8EA5]' : 'text-[#2D728F]'
                                }`}
                        >
                            Descripción
                        </label>
                        <textarea
                            id="description"
                            placeholder="Descripción de la categoría"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={5}
                            required
                            className={`w-full px-4 py-3 rounded-xl border outline-none resize-none transition-colors duration-300 ${isDarkMode
                                ? 'bg-slate-800/50 border-slate-700/50 text-gray-100 placeholder:text-gray-500 focus:border-[#3B8EA5]'
                                : 'bg-white border-gray-200 text-gray-800 placeholder:text-gray-400 focus:border-[#3B8EA5]'
                            }`}
                        />
                    </div>

                    {/* Fecha de Creación */}
                    <div className="max-w-xs">
                        <label
                            htmlFor="creationDate"
                            className={`text-sm mb-3 block font-medium transition-colors duration-300 ${isDarkMode ? 'text-[#3B8EA5]' : 'text-[#2D728F]'
                                }`}
                        >
                            Fecha de Creación
                        </label>
                        <input
                            id="creationDate"
                            type="date"
                            value={creationDate}
                            onChange={(e) => setCreationDate(e.target.value)}
                            required
                            className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors duration-300 ${isDarkMode
                                ? 'bg-slate-800/50 border-slate-700/50 text-gray-100 focus:border-[#3B8EA5] [color-scheme:dark]'
                                : 'bg-white border-gray-200 text-gray-800 focus:border-[#3B8EA5]'
                            }`}
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full h-14 text-base rounded-2xl bg-[#F49E4C] hover:bg-[#F49E4C]/90 text-white font-medium transition-colors shadow-sm"
                        >
                            Guardar Categoría
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}