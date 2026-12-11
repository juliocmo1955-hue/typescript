type MiFuyncion = (a: number, b?: number) => number

const miFuncion: MiFuyncion = (a, b = 2) => {
    return a + b
}

console.log(miFuncion(1))

// const miFuncion = (a: number, b?: number) parámetro opcional
// const miFuncion = (a: number, b: number = 2) parámetro por defecto
