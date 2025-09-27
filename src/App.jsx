
import React from "react";
import NavBar from "./components/NavBar";
import GaleriaInicio from "./components/GaleriaInicio";
import Nosotros from "./components/Nosotros";
import Proyectos from "./components/Proyectos";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import '../src/App.css'


function App() {
  return (
    <>
   
      <NavBar/>
      <GaleriaInicio />
      <Nosotros />
      <Proyectos />
      <Contacto />
      <Footer />
      
    </>
  );
}  export default App;
