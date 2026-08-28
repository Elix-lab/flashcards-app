import express from 'express'
import { type Router } from 'express'
import { createTopic } from '../controllers/topics.controller.js'
import { createDeck } from '../controllers/decks.controller.js'

const router: Router = express.Router()

router.post('/', createTopic)
router.post('/:topicId/decks', createDeck)

export default router
