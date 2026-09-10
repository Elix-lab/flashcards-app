import express from 'express'
import type { Router } from 'express'
import { createCard } from '../controllers/cards.controller.js'
import { deleteDeck, editDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

router.patch('/:deckId', editDeck)
router.post('/:deckId/cards', createCard)
router.delete('/:deckId', deleteDeck)

export default router
