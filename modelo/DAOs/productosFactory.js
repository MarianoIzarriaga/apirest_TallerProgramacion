import ModeloMem from './productosMem.js'
import ModeloFile from './productosFile.js'
import ModeloMongoDB from './productosMongoDB.js'

class ModelFactory {

    static get(tipo) {
        switch (tipo) {
            case 'MEM':
                console.log('Persistencia en Memoria')
                return new ModeloMem()
            case 'FILE':
                console.log('Persistencia en File')
                return new ModeloFile()
            case 'MONGODB':
                console.log('Persistencia en MongoDB')
                return new ModeloMongoDB()
            default:
                console.log('Persistencia por defecto en Memoria')
                return new ModeloMem()
        }
    }
}

export default ModelFactory;