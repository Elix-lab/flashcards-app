/*
 * ROUTER DE TOPICS
 * ----------------
 * Montado en /api/topics (con requireAuth delante, ver server.ts).
 *
 *   GET    /api/topics                  → listar topics del usuario (con decksCount)
 *   GET    /api/topics/:topicId         → un topic
 *   GET    /api/topics/:topicId/decks   → decks de ese topic
 *   POST   /api/topics                  → crear topic
 *   POST   /api/topics/:topicId/decks   → crear deck dentro del topic
 *   PATCH  /api/topics/:topicId         → editar topic
 *   DELETE /api/topics/:topicId         → borrar topic (y sus decks y cards)
 */
import express from 'express'
import { type Router } from 'express'
import { createTopic, getTopics, getDecksByTopic, editTopic, getTopic, deleteTopic } from '../controllers/topics.controller.js'
import { createDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

router.get('/', getTopics)
router.get('/:topicId', getTopic)
router.get('/:topicId/decks', getDecksByTopic)
router.post('/', createTopic)
router.post('/:topicId/decks', createDeck)
router.patch('/:topicId', editTopic)
router.delete('/:topicId', deleteTopic)

export default router
