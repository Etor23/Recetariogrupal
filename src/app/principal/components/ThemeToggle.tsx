import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";

interface ThemeToggleProps {
    isDarkMode?: boolean;
    onToggle?: () => void;
}

export function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            aria-label="Cambiar tema"
        >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </Button>
    );
}
