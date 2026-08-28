import express from 'express'
import type { Router } from 'express'
import { getStats } from '../controllers/stats.controller.js'
const router: Router = express.Router()

router.get('/', getStats)

export default router