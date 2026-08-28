import type { Request, Response } from "express";
import { Topic } from "../models/Topic.js";
import { Deck } from "../models/Deck.js";

export const createTopic = async (req: Request, res: Response) => {
  try {
    const newTopic = await Topic.create(req.body);
    res.status(201).json(newTopic);
  } catch (error) {
    res.status(400).json({ message: "Error creating the topic", error: error });
  }
};

export const getTopics = async (req: Request, res: Response) => {
  try {
    const topics = await Topic.find()

    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const decksCount = await Deck.countDocuments({ topic: topic._id })
        return { ...topic.toObject(), decksCount }
      })
    )

    res.status(200).json(topicsWithCounts)
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener los topics', error: err })
  }
}
