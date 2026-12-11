let text: string = 'Hola'

// number
// boolean
// string[]
// number[]
// object o {}
// {}[]

text = 'Hola2'

console.log(text)


function imprimirCoordenas(pt: {x: number, y: number}) {
    console.log(pt.x)
    console.log(pt.y)
}


imprimirCoordenas({ x: 1, y: 2})

let nameIdObject = { name: 'juan', id: 1, print() {} }

let nameIdObject2 = { name: 'juan', id: 1, print() {}, select() {} }

// no da error por que nameIdObject2 cuenta con todos las propiedades de
// nameIdObject no importa que tenga de más
// pero si es al revez nos da error por que nameIdObject no cuenta con todoas las propeidades
// de nameIdObject2    
nameIdObject = nameIdObject2


const numero = 0

if (numero == 0) {
    let numero = 2
    console.log(numero)
}

console.log(numero)
