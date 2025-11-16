import Servicio from '../servicio/productos.js'


class Controller {
    #servicio = null
    
    constructor(){
        this.#servicio = new Servicio()
    }

    obtenerProductos = async (req,res)=>{
        try{
            const {id} = req.params
            const productos = await this.#servicio.obtenerProductos(id)
            res.json(productos)
        }
        catch(error){
            res.status(500).json({url: req.url, method: req.method,error: error.message} )
        }
        

    }

    guardarProductos = async (req,res) =>{
        try{
            const producto = req.body
            if(!Object.keys(producto).length) throw new Error('El cuerpo de la solicitud esta vacio') //validacion basica para saber si es un objeto vacio(no tiene keys)
            const productoGuardado = await this.#servicio.guardarProductos(producto,res)
            res.json(productoGuardado)
            //res.redirect('/')
        }
        catch(error){
            res.status(500).json({url: req.url, method: req.method,error: error.message} )
        }
    }


    actualizarProductos = async (req,res) =>{
        try {
            const {id} = req.params
            const producto = req.body
            const productoActualizado = await this.#servicio.actualizarProductos(id,producto)
            res.json(productoActualizado)
        }
        catch(error){
            res.status(500).json({url: req.url, method: req.method,error: error.message} )
        }
    }


    borrarProducto = async (req,res) =>{
        try {
             const {id} = req.params
            const productoEliminado = await this.#servicio.borrarProducto(id)
            res.json(productoEliminado)
        }
        catch(error){
            res.status(500).json({url: req.url, method: req.method,error: error.message} )
        }
    }

}



export default Controller;