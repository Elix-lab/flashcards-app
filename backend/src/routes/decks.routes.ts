/*
 * ROUTER DE DECKS
 * ---------------
 * Montado en /api/decks (con requireAuth delante, ver server.ts).
 * Solo conecta cada método + URL con su controller; la lógica está en controllers/.
 *
 *   PATCH  /api/decks/:deckId                → editar un deck
 *   DELETE /api/decks/:deckId                → borrar un deck (y sus cards)
 *   GET    /api/decks/:deckId/cards          → listar las cards del deck
 *   POST   /api/decks/:deckId/cards          → crear una card dentro del deck
 *   PATCH  /api/decks/:deckId/cards/:cardId  → editar una card
 *   DELETE /api/decks/:deckId/cards/:cardId  → borrar una card
 *
 * (Crear un deck y listar decks están en topics.routes.ts porque dependen del topic.)
 */
import express from 'express'
import type { Router } from 'express'
import { createCard, deleteCard, editCard, getCards } from '../controllers/cards.controller.js'
import { deleteDeck, editDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

// Decks
router.patch('/:deckId', editDeck)
router.delete('/:deckId', deleteDeck)

// Cards de un deck
router.get('/:deckId/cards', getCards)
router.post('/:deckId/cards', createCard)
router.patch('/:deckId/cards/:cardId', editCard)
router.delete('/:deckId/cards/:cardId', deleteCard)

export default router
