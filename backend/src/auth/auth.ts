import {betterAuth} from 'better-auth'
import { MongoClient } from 'mongodb'
import { mongodbAdapter } from '@better-auth/mongo-adapter'

const vercelOrigins = [
    process.env.VERCEL_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.BETTER_AUTH_URL,
]
    .filter((origin): origin is string => Boolean(origin))
    .map((origin) => origin.startsWith('http') ? origin : `https://${origin}`)

const client = new MongoClient(process.env.MONGODB_URI!)
const db = client.db()

export const auth = betterAuth({
    trustedOrigins: ["http://localhost:5173", ...vercelOrigins],
    baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
    database: mongodbAdapter(db,{
        client
    }),
    emailAndPassword: {
        enabled: true
    }
})