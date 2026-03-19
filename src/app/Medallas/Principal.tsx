import React, { useState, useEffect } from 'react';
import AdminMedals from './Components/AdminMedals';
import UserMedals from './Components/UserMedals';
import './Principal.css';


function App() {
   const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = savedTheme;
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);

  document.body.classList.remove('light', 'dark');
  document.body.classList.add(newTheme);

  localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="app">
      <h1>Gestión de Medallas</h1>
      {/* 🔘 BOTÓN */}
      <button onClick={toggleTheme} className="btn btn-secondary">
        Cambiar a {theme === 'dark' ? 'modo claro ☀️' : 'modo oscuro 🌙'}
      </button>
      <div className="views">
        <AdminMedals />
        <UserMedals />
      </div>
    </div>
  );
}

export default App;