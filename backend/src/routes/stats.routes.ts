/*
 * ROUTER DE STATS
 * ---------------
 * Montado en /api/stats (con requireAuth delante, ver server.ts).
 *
 *   GET /api/stats → totales de topics, decks y cards del usuario
 */
import express from 'express'
import type { Router } from 'express'
import { getStats } from '../controllers/stats.controller.js'
const router: Router = express.Router()

router.get('/', getStats)

export default router
