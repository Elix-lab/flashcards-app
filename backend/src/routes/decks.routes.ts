/*
 * ROUTER DE DECKS
 * ---------------
 * Montado en /api/decks (con requireAuth delante, ver server.ts).
 * Solo conecta cada método + URL con su controller; la lógica está en controllers/.
 *
 *   PATCH  /api/decks/:deckId        → editar un deck
 *   POST   /api/decks/:deckId/cards  → crear una card dentro del deck
 *   DELETE /api/decks/:deckId        → borrar un deck
 *
 * (Crear un deck y listar decks están en topics.routes.ts porque dependen del topic.)
 */
import express from 'express'
import type { Router } from 'express'
import { createCard, getCards } from '../controllers/cards.controller.js'
import { deleteDeck, editDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

router.patch('/:deckId', editDeck)
router.post('/:deckId/cards', createCard)
router.delete('/:deckId', deleteDeck)
router.get('/:deckId/cards', getCards)

export default router
