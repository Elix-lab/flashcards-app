/*
 * CONTROLLER DE TOPICS
 * --------------------
 * CRUD de topics + listar los decks de un topic.
 * Mismo patrón que decks.controller.ts: validar con Zod → filtrar por userId →
 * 400 si los datos son inválidos, 404 si no existe, 500 si algo explota.
 *
 * Detalle importante: el frontend espera que cada topic venga con `decksCount`
 * (cantidad de decks). Ese campo no existe en la base; se agrega acá en
 * createTopic (siempre 0) y en getTopics (contándolos).
 */
import type { Request, Response } from "express";
import { Topic } from "../models/Topic.js";
import { Deck } from "../models/Deck.js";
import { Card } from "../models/Card.js";
import {
  topicSchema,
  topicParamsSchema,
} from "../validation/topic.validation.js";

// POST /api/topics
// Body: { title, description } → 201 con el topic creado + decksCount: 0
export const createTopic = async (req: Request, res: Response) => {
  try {
    const validation = topicSchema.safeParse(req.body);

    if (!validation.success) {
      return res
        .status(400)
        .json({ message: "Invalid topic data", error: validation.error });
    }

    const newTopic = await Topic.create({...validation.data, userId: req.user!.id});

    // toObject() convierte el documento de Mongoose en un objeto plano
    // para poder agregarle decksCount.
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

// GET /api/topics
// → 200 con todos los topics del usuario (más nuevos primero), cada uno con decksCount.
export const getTopics = async (req: Request, res: Response) => {
  try {
    const topics = await Topic.find({userId: req.user!.id}).sort({ createdAt: "desc" });

    // Por cada topic se hace un countDocuments de sus decks (en paralelo con Promise.all).
    // Funciona bien con pocos topics; con muchos convendría una sola agregación.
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

// GET /api/topics/:topicId
// → 200 con un topic (sin decksCount). Hoy el frontend no lo usa.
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

// GET /api/topics/:topicId/decks
// → 200 con los decks de ese topic (más nuevos primero).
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

// PATCH /api/topics/:topicId
// Body: { title, description } → 200 con el topic actualizado.
// (Responde sin decksCount; el frontend lo conserva haciendo { ...topic, ...data }.)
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

// DELETE /api/topics/:topicId
// Borra el topic con todos sus decks y cards.
// → 200 con un mensaje si se borró, 404 si no existe (o no es del usuario).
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

    // Borrar en cascada las cards y los decks de este topic.
    await Card.deleteMany({ topic: topicId, userId: req.user!.id });
    await Deck.deleteMany({ topic: topicId, userId: req.user!.id });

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
