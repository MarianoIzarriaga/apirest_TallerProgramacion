import { ObjectId } from "mongodb"
import CnxMongoDB from "../DBMongo.js"

class ModeloMongoDB {

    
    constructor(){}


    obtenerProductos = async ()  =>{
        if(!CnxMongoDB.connectionOK){
            throw new Error("Error CNX BASE DE DATOS")
        }

        const productos = await CnxMongoDB.db.collection('productos').find({}).toArray()
        return productos
    }

    obtenerProducto = async id =>{
        if(!CnxMongoDB.connectionOK){
            throw new Error("Error CNX BASE DE DATOS")
        }
        const producto = await CnxMongoDB.db.collection('productos').findOne({_id: ObjectId.createFromHexString(id)})
        return producto
    }

    guardarProducto = async producto =>{
        if(!CnxMongoDB.connectionOK){
            throw new Error("Error CNX BASE DE DATOS")
        }

        await CnxMongoDB.db.collection('productos').insertOne(producto)
        return producto
        
    }


    actualizarProductos = async (id,producto) =>{
        if(!CnxMongoDB.connectionOK){
            throw new Error("Error CNX BASE DE DATOS")
        }
        await CnxMongoDB.db.collection('productos').updateOne(
            {_id: ObjectId.createFromHexString(id)},
            {$set: producto}
        )
        const productoActualizado = await this.obtenerProducto(id)
        return productoActualizado
    }


    borrarProducto = async id =>{
        if(!CnxMongoDB.connectionOK){
            throw new Error("Error CNX BASE DE DATOS")
        }
        const productoEliminado = await this.obtenerProducto(id)
        await CnxMongoDB.db.collection('productos').deleteOne(
            {_id: ObjectId.createFromHexString(id)})  

        return productoEliminado

    }
}


export default ModeloMongoDB