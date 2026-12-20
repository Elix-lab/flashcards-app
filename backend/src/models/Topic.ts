/*
 * MODELO Topic (Mongoose)
 * -----------------------
 * El nivel más alto de organización: un tema (ej: "Inglés", "Historia")
 * que agrupa varios Decks.
 *   - `userId` es el dueño (id de Better Auth).
 * Ojo: `decksCount` NO se guarda en la base; lo calcula el controller
 * (topics.controller.ts → getTopics) cada vez que se piden los topics.
 */
import mongoose, { Schema, model } from "mongoose";

const topicSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: "",
  },
  userId: {
    type: String,
    required: true,
  }
},
{timestamps: true}
);

export const Topic = mongoose.model('Topic', topicSchema)
