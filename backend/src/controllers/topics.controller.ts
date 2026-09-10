import type { Request, Response } from "express";
import { Topic } from "../models/Topic.js";
import { Deck } from "../models/Deck.js";

export const createTopic = async (req: Request, res: Response) => {
  try {
    let newTopic = await Topic.create(req.body);
    res.status(201).json({ ...newTopic.toObject(), decksCount: 0 });
  } catch (error) {
    res.status(400).json({ message: "Error creating the topic", error: error });
  }
};

export const getTopics = async (req: Request, res: Response) => {
  try {
    const topics = await Topic.find().sort({ createdAt: "desc" }).limit(5);

    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const decksCount = await Deck.countDocuments({ topic: topic._id });
        return { ...topic.toObject(), decksCount };
      }),
    );

    res.status(200).json(topicsWithCounts);
  } catch (error) {
    res.status(500).json({ message: "Error getting topics", error: error });
  }
};

export const getTopic = async (req: Request, res: Response) => {
  try {
    const { topicId } = req.params;
    if (!topicId) {
      return res.status(400).json({ message: "No topicId found in the URL" });
    }
    const topic = await Topic.findOne({ _id: topicId });
    res.status(200).json(topic);
  } catch (error) {
    res.status(500).json({ message: "Error getting topic", error: error });
  }
};

export const getDecksByTopic = async (req: Request, res: Response) => {
  try {
    const { topicId } = req.params;
    if (!topicId) {
      return res.status(400).json({ message: "No topicId found in the URL" });
    }
    const decks = await Deck.find({ topic: topicId }).sort({
      createdAt: "desc",
    });
    res.status(200).json(decks);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error getting decks from this topic", error: error });
  }
};

export const editTopic = async (req: Request, res: Response) => {
  try {
    const { topicId } = req.params;
    if (!topicId) {
      return res.status(400).json({ message: "No topicId found in the URL" });
    }

    const toEditTopic = await Topic.findOne({ _id: topicId });
    if (!toEditTopic) {
      return res.status(404).json({ message: "Topic not found in the DB" });
    }

    toEditTopic.title = req.body.title;
    toEditTopic.description = req.body.description;

    await toEditTopic.save();

    res.status(200).json(toEditTopic);
  } catch (error) {
    res.status(500).json({ message: "Error updationg Topic", error: error });
  }
};

export const deleteTopic = async (req: Request, res: Response) => {
  const { topicId } = req.params;
  if (!topicId) {
    return res.status(400).json({ message: "No topicId found in the URL" });
  }

  try {
    const deletedTopic = await Topic.findByIdAndDelete(topicId)
  if(!deleteTopic) {
    return res.status(404).json({message: 'No topic found with that ID', deletedTopic: deletedTopic})
  }
  res.status(200).json({message: 'Topic deleted successfully'})
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error deleting Topic", error: error })
  }
};
