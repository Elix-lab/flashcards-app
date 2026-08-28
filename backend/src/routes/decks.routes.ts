import express from 'express'
import type { Router } from 'express'
import { createCard } from '../controllers/cards.controller.js'

const router: Router = express.Router()

router.post('/:deckId/cards', createCard)

export default router
