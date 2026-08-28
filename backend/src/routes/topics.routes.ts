import express from 'express'
import { type Router } from 'express'

const router: Router = express.Router()

router.get('/', (req,res,next) => {
    res.send('TOPICS')
})

router.post('/', (req,res,next)=>{
    res.status(201).json({
        body: req.body
    })
})

export default router