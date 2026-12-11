// propagación

let obj1: any = {id: 1, nombre: 'Juan'}
const obj2 = {appelido: 'Pérez'}

const obj3 = {...obj1, ...obj2, edad: 1}

// cuando el objeto ya fue definido la prpagación sobreescribe las propiedades que coincidan y añade las nuevas
obj1 = {...obj2}

console.log(obj3)

// también se puede aplicar en arreglos
const arreglo1 = [1, 2, 3]
const arreglo2 = [3, 4, 5]

const arreglo3 = [...arreglo1, ...arreglo2] // 1,2,3,3,4,5

// tuplas

let arreglo4: [string, boolean]

arreglo4 = ['juan', true]

let [texto, inscrito] = arreglo4

console.log(texto)
console.log(inscrito)

let { nombre, id } = obj3

console.log(nombre)
console.log(id)
