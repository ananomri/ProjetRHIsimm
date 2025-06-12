import mongoose from "mongoose";
import { Schema } from "mongoose";

const courseSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    unique: true
  },
  department: {
    type: Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  }
}, { timestamps: true }
);

export default mongoose.model('Course', courseSchema);