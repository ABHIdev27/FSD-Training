import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  taskTitle: { type: String, required: true },
  taskDesc: { type: String, required: true },
  status: { type: String, enum: ["pending", "complete", "due"], default: "pending" },
  date: { type: Date, default: Date.now },
  priority: { type: String, enum: ["low", "medium", "urgent"], default: "low" },
  endDate: { type: Date }
});

export default mongoose.model("Task", taskSchema);
