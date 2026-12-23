import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      trim: true,
      maxlength:60
    },
    status: {
      type: String,
      enum: ["In use", "Available", "Maintenance"],
      default: "Available"
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
},
 {
  timestamps: true,
  optimisticConcurrency: true
 },
);

export default mongoose.model("Equipment", equipmentSchema);