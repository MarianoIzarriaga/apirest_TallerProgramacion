class ModeloMem {

    #productos = null
    
    constructor(){
        this.#productos = [
        { id:'1', nombre: 'Laptop Lenovo Thinkpad',precio: 120000, stock: 12 },
        { id:'2', nombre: 'Monitor Samsung 24”',precio: 45000, stock: 8 },
        { id:'3', nombre: 'Mouse Inalámbrico Logitech',precio: 5000, stock: 15 },
        { id:'4', nombre: 'Teclado Mecánico Razer',precio: 15000, stock: 5 },
    ]
    }


    obtenerProductos = () =>{
        return this.#productos
    }

    obtenerProducto = id =>{
        const producto = this.#productos.find(p => p.id == id)
        return producto || {}
    }

    guardarProducto = producto =>{
        producto.id =  String(parseInt(this.#productos[this.#productos.length-1]?.id || 0) + 1) //generar id automatico
        this.#productos.push(producto)
        return producto
    }


    actualizarProductos = (id,producto) =>{
        producto.id = id

        const index = this.#productos.findIndex(p => p.id == id)
        const productoAnterior = this.#productos[index]
        const productoActualizado = {...productoAnterior,...producto} //actualizacion parcial 

        this.#productos.splice(index,1,productoActualizado)

        return productoActualizado
    }


    borrarProducto = id =>{
        const index = this.#productos.findIndex(p => p.id == id)
        const producto = this.#productos.splice(index,1)[0]

        return producto

    }
}


export default ModeloMem