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

export const editDeck = async (req: Request,res:Response) => {
    try {
        const { deckId } = req.params;
        if (!deckId) {
          return res.status(400).json({ message: "No Deck ID found in the URL" });
        }
    
        const toEditDeck = await Deck.findOne({ _id: deckId });
        if (!toEditDeck) {
          return res.status(404).json({ message: "Deck not found in the DB" });
        }
    
        toEditDeck.title = req.body.title;
        toEditDeck.description = req.body.description;
    
        await toEditDeck.save();
    
        res.status(200).json(toEditDeck);
      } catch (error) {
        res.status(500).json({ message: "Error updationg Deck", error: error });
      }
}

export const deleteDeck = async(req: Request, res:Response) => {
  const { deckId } = req.params;
    if (!deckId) {
      return res.status(400).json({ message: "No Deck ID found in the URL" });
    }
  
    try {
      const deletedDeck = await Deck.findByIdAndDelete(deckId)
    if(!deletedDeck) {
      return res.status(404).json({message: 'No Deck found with that ID', deletedTopic: deletedDeck})
    }
    res.status(200).json({message: 'Deck deleted successfully'})
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error deleting Deck", error: error })
    }
}