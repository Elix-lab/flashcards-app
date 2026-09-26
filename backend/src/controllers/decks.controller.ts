import type { Request, Response } from "express";
import { Deck } from "../models/Deck.js";
import { deckSchema, deckParamsSchema } from "../validation/deck.validation.js";
import { topicParamsSchema } from "../validation/topic.validation.js";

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

    const toEditDeck = await Deck.findOne({ _id: deckId, userId: req.user!.id });
    if (!toEditDeck) {
      return res.status(404).json({ message: "Deck not found in the DB" });
    }

    toEditDeck.title = validationDeck.data.title;
    toEditDeck.description = validationDeck.data.description;

    await toEditDeck.save();

    res.status(200).json(toEditDeck);
  } catch (error) {
    res.status(500).json({ message: "Error updationg Deck", error: error });
  }
};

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
    res.status(200).json({ message: "Deck deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting Deck", error: error });
  }
};
