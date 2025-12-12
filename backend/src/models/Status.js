import mongoose from "mongoose";

const statusSchema = new mongoose.Schema({
 
    url:{
        type: String,
        required: true
    },
    status:{
        type: String,
        required: true
    },
    latency:{
        type: Number,
        required: true
    },
    timeStamp:{
        type: Date,
        default: Date.now
    }

}
)

export default mongoose.model("status", statusSchema)