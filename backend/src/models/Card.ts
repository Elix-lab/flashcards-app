/*
 * MODELO Card (Mongoose)
 * ----------------------
 * Una flashcard: pregunta (front) y respuesta (back).
 * Relaciones: Topic 1 → N Deck 1 → N Card
 *   - `deck` apunta al Deck al que pertenece.
 *   - `userId` es el dueño (id de Better Auth). Se guarda en todos los modelos
 *     para poder filtrar por usuario sin tener que hacer joins.
 * `timestamps: true` agrega createdAt y updatedAt automáticamente.
 *
 * Por ahora solo se usa para crear cards y para contarlas en stats.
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
    userId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const Card = mongoose.model("Card", cardSchema);
