import type { Request, Response } from "express";
import { Card } from "../models/Card.js";
import { Deck } from "../models/Deck.js";
import { Topic } from "../models/Topic.js";

// Gets the total amount of Topics, Decks and Cards
export const getStats = async (req:Request, res:Response) => {
    try {
        const [topicsCount, decksCount, cardsCount] = await Promise.all([
            Topic.countDocuments({userId: req.user!.id}),
            Deck.countDocuments({userId: req.user!.id}),
            Card.countDocuments({userId: req.user!.id}),
        ])
        res.status(200).json({
            topicsCount,
            decksCount,
            cardsCount,
        })
    } catch (error) {
        res.status(400).json({message: 'Error getting stats', error: error})
    }
};
