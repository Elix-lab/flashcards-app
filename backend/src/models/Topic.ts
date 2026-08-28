import mongoose, { Schema, model } from "mongoose";

const topicSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: "",
  },
},
{timestamps: true}
);

export const Topic = mongoose.model('Topic', topicSchema)
