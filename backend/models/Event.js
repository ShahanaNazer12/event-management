const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({

  title:{
    type:String,
    required:true
  },

  description:{
    type:String
  },

  date:{
    type:Date
  },

  location:{
    type:String
  },

  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user"
  }

},{timestamps:true})

// module.exports = mongoose.model("Event",eventSchema)


const Event = mongoose.model('Event',eventSchema);
module.exports = Event;