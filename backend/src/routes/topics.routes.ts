import express from 'express'
import { type Router } from 'express'
import { createTopic, getTopics, getDecksByTopic } from '../controllers/topics.controller.js'
import { createDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

router.get('/', getTopics)
router.get('/:topicId/decks', getDecksByTopic)
router.post('/', createTopic)
router.post('/:topicId/decks', createDeck)

export default router
