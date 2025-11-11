import "./App.css";
import Container from "./components/Container";
import Navbar from "./components/Navbar/Navbar";

import { useState } from "react";

function Contador (){
  const [counter, setCounter] = useState(0);
  
  return (
    <div>
      <p>Vueltas: {counter} </p>
      <button
        onClick={() => setCounter(counter+1)}>Sumar</button>
    </div>
  );
}

function App() {
  return(
    <>
      <Navbar />
      <Container saludo = "prueba de saludo"/>
    </>
  )
}

export default App;
