//La siguiente linea imprime en la consola del navegador el texto Hola javascript
console.log("Hola javascript")

//1.COMENTARIOS:Javascript ignora estas lineas y sirve para explicar el codigo
//comentaro de una linea

/*
Esto es un comentaro
de varias lineas
*/

//2.TIPOS DE DATOS

//Primitivos basicos

//1.Number(numeros)
//ejm: 123, 34.89, -67, 0
console.log(20)
console.log(typeof 20) //number
console.log(123)
console.log(34.89)
console.log(-67)
console.log(typeof -67)

//2.String (texto)
console.log("Victor")
console.log(typeof "Victor")

//3.Boolean (Verdadero o falso)
console.log(true)
console.log(false)

//4.Undefined: no tienen valor aun
let x//estoy declarando una variable
console.log(x)

//5. null: intencionalmente esta vacio
let nombre=null
console.log(nombre)

//Ejercicio, verificar que valores devuelven las siguientes lineas
console.log(typeof 10) //number
console.log(typeof "hola") //string
console.log(typeof true) //boolean
console.log(typeof undefined) //undefined
console.log(typeof null) //object esto es un error(bug) de JS

//3.VARIABLES
//const (no cambia)

const PI=3.1415
console.log(PI)
//NO puede ser reasignado
//PI=4.9888 // Uncaught typeError: Assigment to constant variable

//4.VARIABLES
//let (puede cambiar)
let edad=2026-1981 //inicializando
console.log(edad)
edad=25
console.log(edad)

//5.OPERADORES MATEMATICOS
console.log(1+3)
console.log(6-5)
console.log(2*8)
console.log(2/8)
console.log(10/2)
console.log(7%2)
console.log(3**2)
console.log(Math.pow(3,2))

//EJERCICIO: Dadas dos variables, a con valor 10 y b con valor 3. Realiza ua operacion que permita obtener el residuo de la division entre ay b. Luego muestra el resultado en consola
let a=10
let b=3
console.log(a%b)

console.log(1 == "1") //true (solo compara valor)

//igualdad estricta (recomendacion: usar siempre)
console.log(1 === "1") //false (compara valor y tipo de dato)

//6.OPERADORES LOGICOS (AND Y OR)
console.log(true && false)//false
console.log(true || false)//false
console.log(!false)

//7.CONCATENACION (unir texto)
let nombre2="Victor"
let edad2=39
console.log("Hola"+nombre2) //HolaVictor
console.log("Hola "+nombre2) //Hola Victor
console.log("Hola "+nombre2+", tienes "+edad2 + " años") //Hola Victor, tienes 39 años

//Mejor forma de concatenar (template strings) backtick
console.log(`Hola ${nombre2}, tienes ${edad2} años`)

//8.CONDICIONALES
let numero = 4
if (numero % 2 === 0) {
    console.log("es par")    
}

let nota=17
if (nota >= 13) {
    console.log("Aprobado")    
} else {
    console.log("Desaprobado")
}

let heroe = "Spiderman"
if (heroe === "Batman") {
    console.log("Hola soy Bruce")    
} else if (heroe === "Spiderman"){
    console.log("Hola soy Peter")
} else if (heroe === "Iroman"){
    console.log("Hola soy Tony")
} else{
    console.log("Hola soy un heroe")
}

//TODO: Investiguen la estructura switch

//9.ESTRUCTURAS REPETITIVAS
//for (Sirve para repetir una o varias instrucciones)

for (let i = 0; i < 10; i++) {
    console.log(i)
}

//while

let j=0
while(j<10){
    console.log("While",j)
    j++
}

//do while
let k=0
do{
    console.log("do while",k)
    k++
} while(k<10)

//EJERCICIOS
//1. Definir las variables para hallar el area de un triangulo Base=10 Altura=5
let Base=10
let Altura=5
Area=Base*Altura/2
console.log(`EL area de un triangulo de Base ${Base} y Altura ${Altura} es igual a ${Area}`)
//2. Dado un numero, mostrar "par y mayor a 10", "par y menor e igual a 10", "Impar"
let  Num=8
if(Num>10 && Num%2===0){
    console.log("par y mayor a 10")
}else if(Num<=10 && Num%2===0){
    console.log("par y menor e igual a 10")
}else{
    console.log("Impar")
}
/*3. Dado un numero entero , escribe un programa que:
Muestre fizzbuzz si el numero es divisible entre 3 y 5
Muestre fizz si el numero es divisible entre 3
Muestre buzz si el numero es divisible entre 5
En cualquier otro caso , debe mostrar el mismo numero
*/
let d=5
if(d%3===0 && d%5===0){
    console.log("fizzbuzz")
}else if(d%3===0){
    console.log("fizz")
}else if(d%5===0){
    console.log("buzz")
}else{
    console.log(d)
}

//10. FUNCIONES
// Una funcion es un bloque de codigo reutilizable que hace una tarea
// Entrada ---> Logica ---> Salida con el resultado
// Funcion basica
function saludar() {
    console.log("Hola funciones")
}
saludar()

//funciones con parametros
function saludoConNombre(nombre) {
    console.log(`hola ${nombre}`)
}
saludoConNombre("keyth")

//funciones que retornan valores
function sumar(a,b) {
    const suma = a+b
    return suma
}
let s=sumar(2,3)
console.log(s)

//EJERCICIOS
function esPar(numero) {
    return numero % 2 === 0
}
console.log(esPar(4))
console.log(esPar(7))

//1. Crear una funcion que reciba un numero y devuelva el doble de ese numero por consola
//2. Crear una funcion que reciba dos numeros y devuelva el mayor por consola
//3. Reutilizar el ejercicio de fizzbuzz usando funciones de tal forma que puedan llamarlo de la siguiente manera. ejm fizzbuzz(15)--->fizzbuzz

//11.CADENAS DE TEXTO
//Propiedad .length
console.log("Hola".length)//4

//Acceder a caracteres, cada letra tiene una posicion (empieza en 0)
let miNombre1 ="Victor"
function Nombre(c) {
    console.log(c)
}
for (let i = 0; i < miNombre1.length; i++) {
    Nombre(miNombre1[i]);
}

let miNombre = 'Victor'

console.log(miNombre[0]) // V
console.log(miNombre[1]) // i
console.log(miNombre[2]) // c

// Métodos importantes

console.log(miNombre.toLowerCase()) // victor
console.log(miNombre.toUpperCase()) // VICTOR
console.log(miNombre.includes("ict")) // true

// EJERCICIOS:

// 1. Dado un string, crear una función llamada evaluarTexto que devuelva: "Largo" si tiene más de 10 caracteres y "Corto" si tiene 10 o menos.
function evaluarTexto(cadena) {
    if(cadena.length>10){
        return "Largo"
    } else{
        return "Corto"
    }
}
console.log(evaluarTexto("Hola como estas"))

// 2. Dado un string, crear una función llamada invertirTexto que devuelve el texto invertido. Ej. hola -> aloh
function invertirTexto(cad) {
    
}