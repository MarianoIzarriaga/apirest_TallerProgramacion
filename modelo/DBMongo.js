import { MongoClient } from "mongodb";
import config from "../config.js";

class CnxMongoDB {
    static connectionOK= false
    static db = null

    static conectar = async () => {
        try {
            console.log("Conectado a MongoDB");
            const client = new MongoClient(config.STRCNX)
            await client.connect()
            console.log("Base de datos MongoDB conectada")

            CnxMongoDB.db = client.db(config.BASE)

            CnxMongoDB.connectionOK = true
        }
        catch (error) {
            console.log(`Error de conexión a MongoDB: ${error.message}`);
        }

    }
}

export default CnxMongoDB;