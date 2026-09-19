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
