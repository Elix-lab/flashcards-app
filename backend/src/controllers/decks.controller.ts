import type { Request, Response } from "express";
import { Deck } from "../models/Deck.js";

export const createDeck = async (req:Request, res: Response) => {
    try {
        const newDeck = await Deck.create({
            ...req.body,
            topic: req.params.topicId
        })
        res.status(201).json(newDeck)
    } catch (error) {
        res.status(400).json({message:'Error creating the deck', error: error})
    }
}