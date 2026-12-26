/*
 * MODELO Card (Mongoose)
 * ----------------------
 * Una flashcard: pregunta (front) y respuesta (back).
 * Relaciones: Topic 1 → N Deck 1 → N Card
 *   - `deck` apunta al Deck al que pertenece.
 *   - `topic` apunta al Topic del deck. Se copia del deck al crear la card,
 *     así podemos filtrar o borrar cards por topic sin buscar antes los decks.
 *   - `userId` es el dueño (id de Better Auth). Se guarda en todos los modelos
 *     para poder filtrar por usuario sin tener que hacer joins.
 * `timestamps: true` agrega createdAt y updatedAt automáticamente.
 */
import mongoose, { Schema, model } from "mongoose";

const cardSchema = new Schema(
  {
    front: {
      type: String,
      required: true,
      trim: true,
    },
    back: {
      type: String,
      required: true,
      trim: true,
    },
    deck: {
      type: Schema.Types.ObjectId,
      ref: "Deck",
      required: true,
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

export const Card = mongoose.model("Card", cardSchema);
