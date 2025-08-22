export default App;
import Navbar from "./navbar";
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; 

function App() {
  return (
    <div>
      <Navbar />
      <main className="p-6">
        <h2 className="text-2xl">Bienvenido a Mi App 🚀</h2>
      </main>
    </div>
  );
}


