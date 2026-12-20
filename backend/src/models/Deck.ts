/*
 * MODELO Deck (Mongoose)
 * ----------------------
 * Un mazo de cards dentro de un Topic.
 *   - `topic` apunta al Topic al que pertenece.
 *   - `userId` es el dueño (id de Better Auth).
 * `timestamps: true` agrega createdAt y updatedAt (se usa createdAt para ordenar).
 */
import { Schema, model } from "mongoose";

const deckSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    topic: {
      type: Schema.Types.ObjectId,
      ref: "Topic",
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const Deck = model("Deck", deckSchema);
