type StringOrNumber = number | string

function printObject(obj:string | number) {
    console.log(obj)
}

printObject('hola')
printObject(1)

function suma(a: StringOrNumber, b: StringOrNumber) {
    if (typeof a === 'string') {
        console.log(a + b)
    }
    
    if (typeof a === 'number' && typeof b === 'number') {
        console.log(a - b)
    }
    
}

// Enums


enum DoorState {
    Open,
    Close
}

function stateDoor(state:DoorState) {
    console.log(state)
    switch (state) {
        case DoorState.Open:
            console.log('La puesta esta abierta')
            break;
        case DoorState.Close:
            console.log('La puesta esta cerrada')
            break;
        default:
            break;
    }
}

stateDoor(DoorState.Open)
stateDoor(DoorState.Close)

const valor: number = 11

const mensaje: string = valor > 10 ? 'Es mayor que 10' : 'Es menor que 10'

console.log(mensaje)

function coalecenteNulo(a:number|undefined|null) {
    console.log(`a : ${ a ?? 'Es ta indefinido o es nulo' }`)
}

coalecenteNulo(2)