import {createAuthClient} from 'better-auth/react'
import { process } from 'zod/v4/core'

export const authClient = createAuthClient({
    baseURL: "http://localhost:8080"
})