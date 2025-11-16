import express from 'express';

import Controller from '../controller/productos.js';

class Router{
    #controller = null

    constructor(){
        this.#controller = new Controller()
    }

    config() {
        const router = express.Router();

        router.get('{/:id}', this.#controller.obtenerProductos);
        router.post('/', this.#controller.guardarProductos);
        router.put('/:id', this.#controller.actualizarProductos);
        router.delete('/:id', this.#controller.borrarProducto);

        return router;
    }
    
}


export default Router;