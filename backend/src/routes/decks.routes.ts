import express from 'express'
import type { Router } from 'express'
import { createCard } from '../controllers/cards.controller.js'
import { editDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

router.patch('/:deckId', editDeck)
router.post('/:deckId/cards', createCard)

export default router
