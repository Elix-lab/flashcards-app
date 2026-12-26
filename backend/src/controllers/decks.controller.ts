/*
 * CONTROLLER DE DECKS
 * -------------------
 * Crear, traer uno, editar y borrar decks. (Listar los decks de un topic está en
 * topics.controller.ts → getDecksByTopic, porque la ruta cuelga de /topics.)
 *
 * Patrón que se repite en todos los controllers (todo dentro del try):
 *   1. Validar params y/o body con Zod (safeParse no tira error, devuelve success).
 *   2. Si algo es inválido → 400.
 *   3. Operar en Mongo SIEMPRE filtrando por userId, así nadie toca datos ajenos.
 *   4. Si no se encuentra el documento → 404.
 *   5. Cualquier error inesperado cae en el catch → 400/500.
 */
import type { Request, Response } from "express";
import { Deck } from "../models/Deck.js";
import { Card } from "../models/Card.js";
import { deckSchema, deckParamsSchema } from "../validation/deck.validation.js";
import { topicParamsSchema } from "../validation/topic.validation.js";

// POST /api/topics/:topicId/decks
// Body: { title, description } → responde 201 con el deck creado.
export const createDeck = async (req: Request, res: Response) => {
  try {
    const validationDeck = deckSchema.safeParse(req.body);
    if (!validationDeck.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck data", error: validationDeck.error });
    }
    const validationParams = topicParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Topic ID", error: validationParams.error });
    }

    const { topicId } = validationParams.data;

    // OJO: no se verifica que el topic exista ni que sea de este usuario.
    const newDeck = await Deck.create({
      ...validationDeck.data,
      topic: topicId,
      userId: req.user!.id
    });
    res.status(201).json(newDeck);
  } catch (error) {
    res.status(400).json({ message: "Error creating the deck", error: error });
  }
};

// GET /api/decks/:deckId
// → 200 con un deck, 404 si no existe (o no es del usuario). Lo usa la página de cards.
export const getDeck = async (req: Request, res: Response) => {
  try {
    const validationParams = deckParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID", error: validationParams.error });
    }

    const { deckId } = validationParams.data;

    const deck = await Deck.findOne({ _id: deckId, userId: req.user!.id });
    if (!deck) {
      return res.status(404).json({ message: "Deck not found" });
    }

    res.status(200).json(deck);
  } catch (error) {
    res.status(500).json({ message: "Error getting the deck", error: error });
  }
};

// PATCH /api/decks/:deckId
// Body: { title, description } → responde 200 con el deck actualizado.
export const editDeck = async (req: Request, res: Response) => {
  try {
    const validationParams = deckParamsSchema.safeParse(req.params);
    if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID", error: validationParams.error });
    }
    const validationDeck = deckSchema.safeParse(req.body);
    if (!validationDeck.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck data", error: validationDeck.error });
    }

    const { deckId } = validationParams.data;

    // Buscar por id + userId: si el deck es de otro usuario, se trata como "no existe".
    const toEditDeck = await Deck.findOne({ _id: deckId, userId: req.user!.id });
    if (!toEditDeck) {
      return res.status(404).json({ message: "Deck not found in the DB" });
    }

    toEditDeck.title = validationDeck.data.title;
    toEditDeck.description = validationDeck.data.description;

    // save() actualiza también updatedAt.
    await toEditDeck.save();

    res.status(200).json(toEditDeck);
  } catch (error) {
    res.status(500).json({ message: "Error updationg Deck", error: error });
  }
};

// DELETE /api/decks/:deckId
// Borra el deck y todas sus cards.
// Responde 200 con un mensaje si se borró, 404 si no existe (o no es del usuario).
export const deleteDeck = async (req: Request, res: Response) => {
  try {
    const validationParams = deckParamsSchema.safeParse(req.params)
  if (!validationParams.success) {
      return res
        .status(400)
        .json({ message: "Invalid Deck ID", error: validationParams.error });
    }

  const { deckId } = validationParams.data;
    const deletedDeck = await Deck.findOneAndDelete({_id: deckId, userId: req.user!.id});
    if (!deletedDeck) {
      return res
        .status(404)
        .json({
          message: "No Deck found with that ID",
          deletedTopic: deletedDeck,
        });
    }
    // Borrar también las cards del deck, así no quedan huérfanas en la base.
    await Card.deleteMany({ deck: deckId, userId: req.user!.id });
    res.status(200).json({ message: "Deck deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting Deck", error: error });
  }
};
