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
