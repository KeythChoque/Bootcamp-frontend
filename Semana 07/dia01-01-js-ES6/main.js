// Funciones por declaración

// Funciones sin parámetros

function nomreDeLaFunción() { // Estamos declarando la función
  console.log('Hola a todos G30!')
}

nomreDeLaFunción()

// Funciones con parámetros por defecto con retorno y en múltiples líneas

function calcularSiEsMayorDe18(edad = 1) {
  console.log(edad) // undefined si no pasamos el parámetro
  console.log(undefined > 18) // false
  if (edad > 18) {
    return 'Es mayor de edad'
  } else {
    return 'Es menor de edad'
  }
}

console.log(calcularSiEsMayorDe18()) 
console.log(calcularSiEsMayorDe18(25))

// ARROW FUNCTIONS (Funciones flecha) =>

// Funciones sin parámetros en una línea

// function imprimiendoSaludo1() {
//   console.log('Hola a todos nuevemente - sin arrow functions')
// }

// imprimiendoSaludo1()

const imprimiendoSaludo2 = () => console.log('Hola a todos nuevamente')

imprimiendoSaludo2()

// Funcones con parámetros en un línea

const suma = (numero1, numero2) => numero1 + numero2

console.log(suma(2, 5))

// Arrow functions con parámetros por defecto con retorno y en múltiples líneas

const saludoEnMayusculas = (nombre = 'Anónimo') => {
  const nombreEnMayusculas = nombre.toUpperCase()

  return 'Hola ' + nombreEnMayusculas + '!'
}

console.log(saludoEnMayusculas())
console.log(saludoEnMayusculas('Teffo'))

//PARAMETROS REST (operador rest->...)

const numeros =[4,5,6,9]

function miSuma(n1,n2){
    return n1+n2
}
console.log(miSuma(4,8))
console.log(miSuma(...numeros))

const listaDeNumeros=[6,33,998,1,-66,453]

console.log(Math.max(25,8,65))
console.log(Math.max(...listaDeNumeros))

function miSuma2(...numeros) {
    console.log(numeros)
}

miSuma2(...listaDeNumeros)

// SPREAD OPERATOR (...)
// Sirve para expandir un arreglo, incluso objetos

const frutas = ['manzanas', 'naranjas', 'plátanos', 'sandías', 'duraznos']

const verduras = ['papas', 'cebollas']

// .concat

const frutasYVerduras = [...frutas, ...verduras]

console.log(frutasYVerduras)

const persona = {
  nombre: 'Victor',
  edad: 39,
  color: 'azul'
}

const stack = {
  javascript: 'React.js',
  python: 'Django',
  nodejs: 'Express.js',
  color: 'rojo'
}

const personaYsuStack = {
  ...persona,
  ...stack
}

console.log(personaYsuStack)

const personaYsuStack2 = {
  persona,
  stack
}

console.log(personaYsuStack2)

// Template strings (template literals) 
// Forma moderna de crear cadenas de texto usando backticks(`)
// ${} -> Permite insertar variables o valores directamente

const nombre = 'Victor'
const mensaje = 'Hola ' + nombre + ', bienvenido.'

console.log(mensaje)

const mensaje2 = `Hola ${nombre}, bienvenido.`

console.log(mensaje2)

const a = 99
const b = 48

console.log(`La suma es ${a + b}`)