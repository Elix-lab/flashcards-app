import type { Request, Response } from "express";
import { Card } from "../models/Card.js";
import { cardSchema } from "../validation/card.validation.js";
import { deckParamsSchema } from "../validation/deck.validation.js";

export const createCard = async (req: Request, res: Response) => {
  try {
    const validationCard = cardSchema.safeParse(req.body);
    if (!validationCard.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck data", error: validationCard.error });
    }
    const validationParams = deckParamsSchema.safeParse(req.params)
    if(!validationParams.success) {
        return res.status(400).json({message: 'Invalid Card ID', error: validationParams.error})
    }

    const newCard = await Card.create({
      ...validationCard.data,
      deck: validationParams.data.deckId,
      userId: req.user!.id
    });
    res.status(201).json(newCard);
  } catch (error) {
    res.status(400).json({ message: "Error creating the card", error: error });
  }
};
