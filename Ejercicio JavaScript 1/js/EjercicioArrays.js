// Ejercicio 1: Acceder y modificar elementos
let frutas = ["manzana","banana","pera"]
frutas[1] = "naranja"
console.log(frutas)

// Ejercicio 2: Métodos push y pop
let numeros = [1,2,3]
numeros.push(4)
console.log(numeros)
numeros.pop()
console.log(numeros)

// Ejercicio 3: Concatenar arrays
let animales1 = ["perro","gato"]
let animales2 = ["loro","pez"]
let animales3 = animales1.concat(animales2)
console.log(animales3)

// Ejercicio 4: Dar vuelta un array
let numeros2 = [1,2,3,4,5]
numeros2.reverse()
console.log(numeros2)

// Ejercicio 5: Extraer una parte de un array
let colores = ["rojo","verde","azul","amarillo","violeta"]
let colores2 = colores.slice(1,3)
console.log(colores2)

// Ejercicio 6: Recorrer un array y crear uno nuevo
let edades = [10,15,20,25]
let mayores = edades.map(edad => edad >= 18)
console.log(mayores)

// Ejercicio 7: Mostrar el doble de cada elemento de un array con ForEach
let numeros3 = [2,4,6,8]
numeros3.forEach(numero => console.log(numero * 2))
