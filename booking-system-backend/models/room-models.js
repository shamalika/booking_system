

const mongoose = require("mongoose");

const roomSchema = mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User',
    },
    name:{
        type: String,
        required:[true,'Please add a room name'],
    },
    description:{
        type: String,
        required:[true,'Please add a description'],
    },
    price:{
        type:Number,
        required:[true,'Please add a price per night'],
    },
    capacity:{
        type:Number,
        requied:[true,'Please add maximum capacity'],
        default:1,
    },

},

    {
        timestamps:true,
    }
);

const Room = mongoose.model('Room',roomSchema);

module.exports = Room;