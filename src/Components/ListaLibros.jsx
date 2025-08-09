import { useState } from "react";
import libros from '../data/Libros.json';
import '../App.css';

function ListaLibros() {
  // Acceso correcto a los datos según la estructura del JSON
  const categorias = libros.libros.categorias;
  const [filtro, setFiltro] = useState("Todos");

  // Lista de temas para el <select>
  const temasDisponibles = ["Todos", ...categorias.map((cat) => cat.nombre)];

  // Filtrado de libros
  const librosFiltrados = categorias
    .filter((cat) => filtro === "Todos" || cat.nombre === filtro)
    .flatMap((cat) =>
      cat.libros.map((libro) => ({
        ...libro,
        tema: cat.nombre, // Agrega el nombre de la categoría a cada libro
      }))
    );

  return (
    <div>
      <h2>Biblioteca Interactiva</h2>

      <label htmlFor="filtro-tema">Filtrar por tema:</label>
      <select
        id="filtro-tema"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      >
        {temasDisponibles.map((tema, i) => (
          <option key={i} value={tema}>
            {tema}
          </option>
        ))}
      </select>

      <div className="lista-libros">
        {librosFiltrados.map((libro) => (
          <div key={libro.id} className="card-libro">
            <h3>{libro.titulo}</h3>
            <p><strong>Autor:</strong> {libro.autor}</p>
            <p><strong>Editorial:</strong> {libro.editorial}</p>
            <p><strong>Edición:</strong> {libro.edicion}</p>
            <p><strong>Nivel:</strong> {libro.nivel}</p>
            <p><strong>Tema:</strong> {libro.tema}</p>
            <p><strong>¿Por qué leerlo?</strong> {libro.porQue}</p>
            <a
              href={libro.linkCompra}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver recurso
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaLibros;