import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 8080
const MODO_PERSISTENCIA = process.env.MODO_PERSISTENCIA || 'MEM'  //MEM o FILE o MONGODB
const STRCNX = process.env.STRCNX || 'mongodb://localhost:27017'
const BASE = process.env.BASE || 'mibase'

export default {
    PORT,
    MODO_PERSISTENCIA,
    STRCNX,
    BASE
}