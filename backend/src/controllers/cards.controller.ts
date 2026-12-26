/*
 * CONTROLLER DE CARDS
 * -------------------
 * CRUD de cards dentro de un deck. Todas las rutas cuelgan de /api/decks/:deckId/cards
 * (ver decks.routes.ts). Sigue el mismo patrón que decks.controller.ts:
 * validar con Zod → operar en Mongo filtrando por userId → 404 si no existe.
 */
import type { Request, Response } from "express";
import { Card } from "../models/Card.js";
import { Deck } from "../models/Deck.js";
import { cardParamsSchema, cardSchema } from "../validation/card.validation.js";
import { deckParamsSchema } from "../validation/deck.validation.js";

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
    const validationParams = deckParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID", error: validationParams.error });
    }

    const { deckId } = validationParams.data;

    // 3. Verificar que el deck exista y sea de este usuario.
    const deck = await Deck.findOne({ _id: deckId, userId: req.user!.id });
    if (!deck) {
      return res.status(404).json({ message: "Deck not found" });
    }

    // 4. Crear la card asociada al deck, a su topic y al usuario logueado.
    const newCard = await Card.create({
      ...validationCard.data,
      deck: deckId,
      topic: deck.topic,
      userId: req.user!.id,
    });
    res.status(201).json(newCard);
  } catch (error) {
    res.status(500).json({ message: "Error creating the card", error: error });
  }
};

// GET /api/decks/:deckId/cards
// Responde 200 con las cards del deck, las más nuevas primero.
export const getCards = async (req: Request, res: Response) => {
  try {
    const validationParams = deckParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID", error: validationParams.error });
    }

    const { deckId } = validationParams.data;

    const cards = await Card.find({ userId: req.user!.id, deck: deckId }).sort({
      createdAt: -1,
    });
    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ message: "Error getting the cards", error: error });
  }
};

// PATCH /api/decks/:deckId/cards/:cardId
// Body: { front, back } → responde 200 con la card editada, 404 si no existe.
export const editCard = async (req: Request, res: Response) => {
  try {
    const validationParams = cardParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID or Card ID", error: validationParams.error });
    }
    const validationCard = cardSchema.safeParse(req.body);
    if (!validationCard.success) {
      return res
        .status(400)
        .json({ message: "Invalid Card data", error: validationCard.error });
    }

    const { deckId, cardId } = validationParams.data;

    // Buscar por id + deck + userId: si es de otro usuario, se trata como "no existe".
    const toEditCard = await Card.findOne({
      _id: cardId,
      deck: deckId,
      userId: req.user!.id,
    });
    if (!toEditCard) {
      return res.status(404).json({ message: "Card not found" });
    }

    toEditCard.front = validationCard.data.front;
    toEditCard.back = validationCard.data.back;

    // save() actualiza también updatedAt.
    await toEditCard.save();

    res.status(200).json(toEditCard);
  } catch (error) {
    res.status(500).json({ message: "Error editing the card", error: error });
  }
};

// DELETE /api/decks/:deckId/cards/:cardId
// Responde 200 con la card borrada, 404 si no existe.
export const deleteCard = async (req: Request, res: Response) => {
  try {
    const validationParams = cardParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID or Card ID", error: validationParams.error });
    }
    const { cardId, deckId } = validationParams.data;

    const deletedCard = await Card.findOneAndDelete({
      _id: cardId,
      deck: deckId,
      userId: req.user!.id,
    });
    if (!deletedCard) {
      return res.status(404).json({ message: "Card not found" });
    }
    res
      .status(200)
      .json({ message: "Card successfully deleted", card: deletedCard });
  } catch (error) {
    res.status(500).json({ message: "Error deleting the card", error: error });
  }
};
