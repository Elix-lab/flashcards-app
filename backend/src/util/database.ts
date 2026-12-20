/*
 * Conexión de Mongoose a MongoDB.
 * Se llama una sola vez al arrancar el servidor (server.ts → startServer).
 * Mongoose es el que usan los modelos Topic, Deck y Card.
 */
import mongoose from 'mongoose'

export const connectDB = async () => {
    const uri = process.env.MONGODB_URI
    if(!uri) {
        throw new Error('MONGO_URI variable in .env file is missing')
    }
    try {
        await mongoose.connect(uri)
        console.log('MongoDB connected')
    } catch (err) {
        // Sin base de datos la app no sirve, así que se corta el proceso.
        console.error('Error connecting to MongoDB:', err)
        process.exit(1)
    }
}
