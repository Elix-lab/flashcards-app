import type { Request, Response } from "express";
import { Topic } from "../models/Topic.js";


export const createTopic = async (req:Request, res: Response) => {
    try {
        const newTopic = await Topic.create(req.body)
        res.status(201).json(newTopic)
    } catch (error) {
        res.status(400).json({message: 'Error creating the topic', error: error})
    }
}