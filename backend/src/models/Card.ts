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
    // userId: {
    //   type: String,
    //   required: true,
    // },
  },
  { timestamps: true },
);

export const Card = mongoose.model("Card", cardSchema);
