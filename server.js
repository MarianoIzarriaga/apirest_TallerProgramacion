import express from 'express';
import RouterProductos from './router/productos.js';

class Server {

    #port = null
    #routerProductos = null

    constructor(port) {
        this.#port = port;
        this.#routerProductos = new RouterProductos().config()
    }

    start(){
        const app = express();
        app.use(express.json()); //PARA PODER LEER JSON EN EL BODY


        //Servicio de recursos estaticos
        app.use(express.static('public'));
        app.use(express.urlencoded({extended:true})); //para poder leer datos de formularios


        app.use('/api/productos', this.#routerProductos);

        const server = app.listen(this.#port, () => console.log(`Server is running on http://localhost:${this.#port}`));
        server.on('error', (error) => console.log(`Error en el servidor: ${error.message}`)) 
    }
    
}

export default Server;