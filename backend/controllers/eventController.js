const Event = require("../models/Event")
const User = require("../models/User")

exports.createEvent = async(req,res)=>{

  const event = await Event.create({
    ...req.body,
    createdBy:req.user.id
  })

  res.json(event)
}

exports.getEvents = async(req,res)=>{

  const events = await Event.find().populate("createdBy","name email")

  res.json(events)
}

exports.updateEvent = async(req,res)=>{

  const event = await Event.findById(req.params.id)

  if(event.createdBy.toString() !== req.user.id){
    return res.status(403).json({message:"Not allowed"})
  }

  const updated = await Event.findByIdAndUpdate(req.params.id,req.body,{new:true})

  res.json(updated)
}

exports.deleteEvent = async(req,res)=>{

  const event = await Event.findById(req.params.id)

  if(event.createdBy.toString() !== req.user.id){
    return res.status(403).json({message:"Not allowed"})
  }

  await event.deleteOne()

  res.json({message:"Event deleted"})
}