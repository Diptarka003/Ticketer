import mongoose from "mongoose"
const ticket= new mongoose.Schema({
    "title":String,
    "description":String,
    "createdAt":{type:Date, default:Date.now()},
    "createdBy":
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    "deadline":String,
    "priority":String,
    "requiredSkills":[String],
    "helpfulNotes":String,
})
export const Ticket=mongoose.model("Ticket",ticketSchema)