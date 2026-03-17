import "../../styles/login/index.css";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChefHat, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { register as registerService } from './authService';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setLoading(true);
    try {
      await registerService(formData.email, formData.password);
      navigate('/');
    } catch {
      setError('Error al crear la cuenta. El correo puede ya estar registrado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <ChefHat className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl text-primary">Recetario</h2>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl mb-2 text-foreground">Crea tu cuenta</h2>
            <p className="text-muted-foreground">
              Únete a nuestra comunidad de amantes de la cocina
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 bg-input-background border-2 border-border focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 pr-10 bg-input-background border-2 border-border focus:border-primary"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="pl-10 pr-10 bg-input-background border-2 border-border focus:border-primary"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}

            <div className="flex items-start gap-2">
              <input type="checkbox" className="w-4 h-4 mt-1 accent-primary" required />
              <label className="text-sm text-muted-foreground">
                Acepto los{' '}
                <a href="#" className="text-primary hover:text-primary/80">Términos de Servicio</a>
                {' '}y la{' '}
                <a href="#" className="text-primary hover:text-primary/80">Política de Privacidad</a>
              </label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6"
            >
              {loading ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>

            <div className="text-center">
              <span className="text-muted-foreground">¿Ya tienes una cuenta? </span>
              <Link to="/" className="text-primary hover:text-primary/80 transition-colors">
                Inicia sesión
              </Link>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs text-center text-muted-foreground">
              Protegemos tu información con encriptación de nivel empresarial
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/90 to-destructive/90 z-10" />
        <img
          src="https://images.unsplash.com/photo-1716203045308-e497c8337b96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwa2l0Y2hlbiUyMGluZ3JlZGllbnRzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzcwNzQ2MjEyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Cooking background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white p-12">
          <ChefHat className="w-20 h-20 mb-6" />
          <h1 className="text-5xl mb-4 text-white">Únete a Recetario</h1>
          <p className="text-xl text-center max-w-md text-white/90">
            Miles de recetas deliciosas esperándote
          </p>
          <div className="mt-12 grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">5000+</div>
              <div className="text-sm text-white/80">Recetas</div>
            </div>
            <div>
              <div className="text-4xl mb-2">2000+</div>
              <div className="text-sm text-white/80">Chefs</div>
            </div>
            <div>
              <div className="text-4xl mb-2">10k+</div>
              <div className="text-sm text-white/80">Usuarios</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
