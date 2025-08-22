import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4 flex items-center justify-between">
      
      <h1 className="text-xl font-bold">Barra de navegacion</h1>

      
      <ul className="hidden md:flex gap-6">
        <li><a href="#" className="hover:underline">Inicio</a></li>
        <li><a href="#" className="hover:underline">Servicios</a></li>
        <li><a href="#" className="hover:underline">Contacto</a></li>
      </ul>

      
      <button
        className="md:hidden text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      
      {menuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-indigo-600 flex flex-col items-center gap-4 py-6 md:hidden">
          <li><a href="#" className="hover:underline">Inicio</a></li>
          <li><a href="#" className="hover:underline">Servicios</a></li>
          <li><a href="#" className="hover:underline">Contacto</a></li>
        </ul>
      )}
    </nav>
  );
}

import React from "react";
import ReactDOM from "react-dom/client";    