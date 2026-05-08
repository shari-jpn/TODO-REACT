import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Component from './component'
import TarjetaImagen from './tarjeta-imagen'

function App() {
  const [contador, setContador] = useState(0);
  const [nombre, setNombre] = useState("")
  return (
    <div>
      <h1> Practica de React</h1>
      <h2> ¿Que quiere hacer? </h2>

      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
      <button onClick={() => setContador(contador - 1)}>Disminuir</button>
      <button onClick={() => setContador(0)}>Reset</button> 
      <Component texto={contador} />

      <input
        type= "text"
        placeholder="escribe algo"
        onChange={(e) => setNombre(e.target.value)} 
      />
      <p> {nombre}</p>

{/*       <img src= {reactLogo} alt='react'/>
      <h4>logo de react</h4> */}

{/*otra forma de hacerlo*/}
      <TarjetaImagen 
        titulo="Logo de React"
        src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
        alt="Logo de React"
        descripcion="Este es el logo oficial de React"
      />

      <TarjetaImagen 
        titulo="Logo de Vite"
        src="https://vitejs.dev/logo.svg"
        alt="Logo de Vite"
        descripcion="Este es el logo oficial de Vite"
      />

    </div>
    
  )
}

export default App
