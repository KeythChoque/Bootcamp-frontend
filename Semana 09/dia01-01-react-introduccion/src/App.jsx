/*
ESM (ECMAScript Modules)
Es una forma moderna de importar archivos, exportas archivos, compartir codigo entre archivos
Gracias a esto podemos devidir el proyecto en partes pequeñas y organizadas.

import frutas from "./modules.js" //Estamos trayendo la constante frutas desde otro archivo
console.log(frutas)

import {curso as MiCurso,PI} from "./modules.js"
console.log(MiCurso)
console.log(PI)
*/
//01 - Componente base usando function 
/*
function Welcome() {
  return <h1>Bienvenidos a React.js!</h1>
}

export default Welcome
*/
/*Que es un componente
* Es una funcion, devuleve JSX, todo componente en su nombre empieza con mayuscula.

Partes de un componente
1. Imports (Si los hay)
2. Logica (variables, hooks, functions)
3. Return -> JSX
4. Export (Nos sirve para crear un modulo)

Reglas basicas de un componente
* Un solo elemento padre
* Es recomendable que la funcion tenga el mismo nombre del archivo. Ejm App.jsx -> App
*/

// 02 - Componente base usando arrow functions
/*
const App =() => {
  return <h1>Bienvenidos a React</h1>
}
export default App
*/
//03 - Componente usando multiples lineas + Fragments (<></>)
/*
const App =() => {
/*  return (
  <section>
    <h1>Bienvenidos a React</h1>
      <p>Estamos aprendiendo sobre componentes</p>
  </section>
  )
 return ( 
  <> //utilizando fragmentos
    <h1>Bienvenidos a React</h1>
      <p>Estamos aprendiendo sobre componentes</p>
  </>
 )
}
export default App
*/
//04 - Extensiones de VSCODE
//Snippets para crear components (rfc, rafce)
/*snippet: rfc
import React from 'react'

export default function App() {
  return (
    <div>App</div>
  )
}
*/
/*snippet: rafce
import React from 'react'

const App = () => {
  return (
    <div>App</div>
  )
}

export default App
*/

//05 - Anidar componentes dentro de otros
/*
function ComponenteSaludo() {
  return (
    <h4>Hola a todos</h4>
  )
}

function ComponenteDespedida() {
  return (
    <h4>Adios a todos</h4>
  )
}

const App = () => {
  return (
    <section>
      <h3>Componentes anidados</h3>

      <ComponenteSaludo />

      <ComponenteDespedida />
    </section>
  )
}

export default App
*/
// 6 - Importando componentes externos
/*
import {ComponenteSaludo} from "./componentes/ComponenteSaludo.jsx"

import {ComponenteDespedida} from "./componentes/ComponenteDespedida.jsx"

const App = () => {
  return (
    <section>
      <h3>Componentes anidados</h3>

      <ComponenteSaludo />

      <ComponenteDespedida />
    </section>
  )
}

export default App
*/
//07 - Usando expresiones con jsx -> "{}"
/*
import { LISTA_DE_FRUTAS,EDAD,curso } from "./componentes/frutas"

const App = () => {
  const suma = 8 + 9
  const nombre = "Keyth"
  // Comentarios en React.js van dentro del cuerpo de la funcion
  /*Otro comentario multilinea dentro el cuerpo de la funcion*//*
  return (
    <section>
      <h1>Usando expresiones con jsx</h1>
      <p>{suma}</p>
      <p>{nombre}</p>
      <p>{1 + 2 * 9 **2 }</p>
      <p>{`Hola ${nombre}`}</p>

      <p>{LISTA_DE_FRUTAS}</p>
      <p>{EDAD}</p>
      <p>{JSON.stringify(curso)}</p>
      <p>{curso.nombre}</p>
      <p>{curso.nota}</p>
    </section>
  )
}

export default App */

//08 - Propiedades de un componente (Ahora el componente sera reutilizado)
/*
const BienvenidaPersonalizada = (props) => {
  return <h3>Hola {props.nombre}, tu edad es {props.edad ?? '0'} años</h3>
}

const App = () => {
  return (
    <div>
      <h4>Propiedades de un componente</h4>

      <BienvenidaPersonalizada nombre="Keyth" edad="26"/>
      <BienvenidaPersonalizada nombre="Victor" edad="40"/>
      <BienvenidaPersonalizada nombre="Herson"/>
    </div>
  )
}

export default App*/

//09 - Propiedades de un componente (Con destructuring)
const BienvenidaPersonalizada = ({nombre, edad, color}) => {
  return <h3>Hola {nombre}, tu edad es {edad ?? '0'} años, y tu color favorito es {color}</h3>
}

const App = () => {
  return (
    <div>
      <h4>Propiedades de un componente</h4>

      <BienvenidaPersonalizada nombre="Keyth" edad="26" color="amarillo"/>
      <BienvenidaPersonalizada nombre="Victor" edad="40"/>
      <BienvenidaPersonalizada nombre="Herson"/>
    </div>
  )
}

export default App