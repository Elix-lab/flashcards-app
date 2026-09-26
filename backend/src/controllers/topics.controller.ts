import type { Request, Response } from "express";
import { Topic } from "../models/Topic.js";
import { Deck } from "../models/Deck.js";
import {
  topicSchema,
  topicParamsSchema,
} from "../validation/topic.validation.js";

export const createTopic = async (req: Request, res: Response) => {
  try {
    const validation = topicSchema.safeParse(req.body);

    if (!validation.success) {
      return res
        .status(400)
        .json({ message: "Invalid topic data", error: validation.error });
    }

    const newTopic = await Topic.create({...validation.data, userId: req.user!.id});

    res.status(201).json({
      ...newTopic.toObject(),
      decksCount: 0,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating the topic",
      error: error,
    });
  }
};

export const getTopics = async (req: Request, res: Response) => {
  try {
    const topics = await Topic.find({userId: req.user!.id}).sort({ createdAt: "desc" });

    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const decksCount = await Deck.countDocuments({ topic: topic._id });

        return {
          ...topic.toObject(),
          decksCount,
        };
      }),
    );

    res.status(200).json(topicsWithCounts);
  } catch (error) {
    res.status(500).json({
      message: "Error getting topics",
      error: error,
    });
  }
};

export const getTopic = async (req: Request, res: Response) => {
  try {
    const validation = topicParamsSchema.safeParse(req.params);

    if (!validation.success) {
      return res
        .status(400)
        .json({ message: "Invalid Topic ID", error: validation.error });
    }

    const { topicId } = validation.data;

    const topic = await Topic.findOne({ _id: topicId, userId: req.user!.id });

    if (!topic) {
      return res.status(404).json({
        message: "No topic found with this ID",
      });
    }

    res.status(200).json(topic);
  } catch (error) {
    res.status(500).json({
      message: "Error getting topic",
      error: error,
    });
  }
};

export const getDecksByTopic = async (req: Request, res: Response) => {
  try {
    const validation = topicParamsSchema.safeParse(req.params);

    if (!validation.success) {
      return res
        .status(400)
        .json({ message: "Invalid Topic ID", error: validation.error });
    }

    const { topicId } = validation.data;

    const decks = await Deck.find({ topic: topicId, userId: req.user!.id }).sort({
      createdAt: "desc",
    });

    res.status(200).json(decks);
  } catch (error) {
    res.status(500).json({
      message: "Error getting decks from this topic",
      error: error,
    });
  }
};

export const editTopic = async (req: Request, res: Response) => {
  try {
    const validationParams = topicParamsSchema.safeParse(req.params);

    if (!validationParams.success) {
      return res.status(400).json({
        message: "Invalid Topic ID",
        error: validationParams.error,
      });
    }

    const { topicId } = validationParams.data;

    const toEditTopic = await Topic.findOne({ _id: topicId, userId: req.user!.id });

    if (!toEditTopic) {
      return res.status(404).json({
        message: "No topic found with this ID",
      });
    }

    const validationBody = topicSchema.safeParse(req.body);

    if (!validationBody.success) {
      return res.status(400).json({
        message: "Invalid topic data",
        error: validationBody.error,
      });
    }

    toEditTopic.title = validationBody.data.title;
    toEditTopic.description = validationBody.data.description;

    await toEditTopic.save();

    res.status(200).json(toEditTopic);
  } catch (error) {
    res.status(500).json({
      message: "Error updating Topic",
      error: error,
    });
  }
};

export const deleteTopic = async (req: Request, res: Response) => {
  try {
    const validation = topicParamsSchema.safeParse(req.params);

    if (!validation.success) {
      return res
        .status(400)
        .json({ message: "Invalid Topic ID", error: validation.error });
    }

    const { topicId } = validation.data;

    const deletedTopic = await Topic.findOneAndDelete({_id: topicId, userId: req.user!.id});

    if (!deletedTopic) {
      return res.status(404).json({
        message: "No topic found with this ID",
      });
    }

    res.status(200).json({
      message: "Topic deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error deleting Topic",
      error: error,
    });
  }
};