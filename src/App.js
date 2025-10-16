
// Funciones asincronicas 
import React, { useState, useEffect } from "react"
import './App.css';
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import Footer from "./componentes/Footer";
import imagen from './componentes/imagen/PortModificada.jpg';

// Cuales variables de estado considera ustedes que se requieren
// Una para manegar el modo en que se encuentra  Registra / Libros, mensaje, cada campo  del formulario, cargado
const App = () => {
  const [libros, setLibros] = useState([]);
  const [librosCon, setLibrosCon] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [editorial, setEditorial] = useState('');
  const [categoria, setCategoria] = useState('');
  const [anoPublicacion, setAnopublicacion] = useState('');
  const [descBreve, setDescBreve] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const url = "http://localhost:3001/librerias";

  // función para cargar libros
  const fetchLibros = async () => {
    try {
      setLoading(true);
      setError(null);
      const responseCon = await fetch(url);
      if (!responseCon.ok) {
        throw new Error(`HTTP error! status: ${responseCon.status}`);
      }
      const dataCon = await responseCon.json();
      setLibrosCon(dataCon);
    } catch (errCon) {
      console.error(errCon);
      setError("No se pudieron traer los libros");
    } finally {
      setLoading(false);
    }
  };

  // al montar el componente, cargar la lista
  useEffect(() => {
    fetchLibros();
  }, []);

   // Para no utilizar UseEffect se realiza de lo siguiente forma
  // Logica para conectarse al Servidor y mostrar los mensajes
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones 
    if (!titulo.trim() || !autor.trim() || !editorial.trim() || !categoria.trim() || !anoPublicacion.trim() || !descBreve.trim()) {
      setError("Informacion de libro son obligatorios");
      return;
    }

    // Tratar de conectar, espere una promesa  (fetch ) de la url  -- Porque utilizamos un express 
    // Un diccionario que contiene el metodo POST se pone en masyuscula para que lo lea express
    // encabezado paso un diccionario 
    // body como interpretar la informacion Convierto JSON a String
    try {
      // indico que esto cargando e inicializo mensaje
      setLoading(true);
      setError(null);
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'content-Type': 'application/json' },
        body: JSON.stringify({ titulo, autor, editorial, categoria, anoPublicacion, descBreve }),
      });

      // si la respuesta esta bien paso el mensaje y limpio las variables
      if (!response.ok) {
        const mensajeError = await response.text();
        throw new Error(`Error al guardar libro: ${response.status} ${mensajeError}`)
      }
       // como cargar o empaquetar la informacion, la informacion viene en string lo convierte a json
      const data = await response.json();
      setLibros(prev => [...prev, data]);
      setTitulo('');
      setAutor('');
      setEditorial('');
      setCategoria('');
      setAnopublicacion('');
      setDescBreve('');
      setError(null);
      setMensaje("Libro ha sido agregado con exito...");

      // tomamos el error   
    } catch (error) {
      console.error(error);
      setError(error.message || "No se pudo conectar al servidor. Revisar que haya conexion con el Backend");

    } finally {
      setLoading(false);
    }
  };

  return (
    // Se pone igual al nombre definido en Index.js
    <div className="container">
      <div className="card">
        <h2>Libreria Lobito Travieso</h2>     
        {/* En el formulario le pasamos la funcion para conectarse  */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titulo</label>
            <input
              type="String"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Autor</label>
            <input
              type="String"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Editorial</label>
            <input
              type="String"
              value={editorial}
              onChange={(e) => setEditorial(e.target.value)}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Categoría</label>
            <input
              type="String"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Año Publicación</label>
            {/* // se pasa el valor como un propos {}*/}
            <input
              type="number"
              value={anoPublicacion}
              onChange={(e) => setAnopublicacion(e.target.value)}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Sinopsis</label>
            <textarea
              id="Descripción Breve"
              value={descBreve}
              onChange={(e) => setDescBreve(e.target.value)}
              rows={3}
              required
              className="form-input"
            />
          </div>
          {/* Se le agrega funcionalidad submit, que se desahbilite cuando cargando  */}
          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            Registrar
          </button>
        </form>
        <div className="Mensajes">
            {mensaje && <p style={{ color: "green"}}>{mensaje}</p>}
            {error   && <p style={{ color: "red" }}>{error}</p>}
        </div>
        {/* muestro los libros cargados */}
        <div className="libro_cons" > 
          {loading && <p>Cargando…</p>}
          <Card sx={{ maxWidth: 345, margin: '20px auto' }}>
            {librosCon.map((libro) => (
              <CardContent key={libro.titulo} sx={{ alignContent: "center" }}>
              <CardMedia
                component='img'
                height='50'
                image={imagen}
                alt="Ilustracion de un libro"
              />
                <Typography gutterBottom variant="h5"> Titulo: {libro.titulo}</Typography>
                <Typography variant="body2" color="text.seconday"> Autor: {libro.autor} </Typography>
                <Typography variant="body2" color="text.seconday"> Editorial: {libro.editorial} </Typography>
                <Typography variant="body2" color="text.seconday"> Categoria: {libro.categoria} </Typography>
                <Typography variant="body2" color="text.seconday"> Año Publicación: {libro.anoPublicacion} </Typography>
              </CardContent>
            ))}
          </Card>
        </div> 
        <Footer/>
      </div>    
    </div>
  );
};

export default App;
