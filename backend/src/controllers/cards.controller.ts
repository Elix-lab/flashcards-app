import type { Request, Response } from "express";
import { Card } from "../models/Card.js";

export const createCard = async (req:Request, res:Response) => {
    try {
        const newCard = await Card.create({
            ...req.body,
            deck: req.params.deckId
        })
        res.status(201).json(newCard)
    } catch (error) {
        res.status(400).json({message:'Error creating the card', error: error})
    }
}