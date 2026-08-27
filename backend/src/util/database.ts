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
        console.error('Error connecting to MongoDB:', err)
        process.exit(1)
    }
}
