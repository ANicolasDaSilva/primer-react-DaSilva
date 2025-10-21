import "./App.css";
import Navbar from "./components/NavBar";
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
      <Contador />
    </>
  )
}

export default App;
