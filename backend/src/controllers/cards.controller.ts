/*
 * CONTROLLER DE CARDS
 * -------------------
 * Por ahora solo existe crear una card.
 * Se llega acá desde decks.routes.ts: POST /api/decks/:deckId/cards
 */
import type { Request, Response } from "express";
import { Card } from "../models/Card.js";
import { cardSchema } from "../validation/card.validation.js";
import { deckParamsSchema } from "../validation/deck.validation.js";
import { error } from "node:console";

// POST /api/decks/:deckId/cards
// Body: { front, back } → responde 201 con la card creada.
export const createCard = async (req: Request, res: Response) => {
  try {
    // 1. Validar el body (front/back) con Zod.
    const validationCard = cardSchema.safeParse(req.body);
    if (!validationCard.success) {
      return res
        .status(400)
        .json({ message: "Invalid Card data", error: validationCard.error });
    }
    // 2. Validar que :deckId tenga formato de ObjectId de Mongo.
    const validationParams = deckParamsSchema.safeParse(req.params)
    if(!validationParams.success) {
        return res.status(400).json({message: 'Invalid Deck ID', error: validationParams.error})
    }

    // 3. Crear la card asociada al deck y al usuario logueado.
    // OJO: no se verifica que el deck exista ni que sea de este usuario.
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


// TENGO QUE TRAER UNA LISTA DE CARDS POR LO TANTO UN GET
export const getCards = async (req:Request, res: Response) => {
  const validationParams = deckParamsSchema.safeParse(req.params)
  if(!validationParams.success) {
    return res.status(400).json({message: 'Invalid Deck Id param', error: validationParams.error})
  }

  let {deckId} = validationParams.data

  try {
    const cards = await Card.find({userId: req.user!.id, deck: deckId})
    res.status(200).json({cards})
  } catch (error) {
    res.status(400).json({ message: "Error getting the cards", error: error });
  }
}