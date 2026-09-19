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
    // userId: {
    //   type: String,
    //   required: true,
    // },
  },
  { timestamps: true },
);

export const Deck = model("Deck", deckSchema);
